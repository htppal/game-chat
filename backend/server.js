const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// In-memory data store
const users = new Map(); // socketId -> { id, name, isOnline }
const bannedUsers = new Set(); // Set of banned user IDs

const ADMIN_PASSWORD = '15963';

function generateUniqueId() {
  return Math.random().toString(36).substr(2, 9);
}

io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // User registering their identity
  socket.on('register', ({ name }) => {
    const userId = generateUniqueId();
    if (bannedUsers.has(userId)) {
      socket.emit('banned', { message: 'You are banned from this server.' });
      socket.disconnect();
      return;
    }

    const userData = { id: userId, name: name || 'Anonymous', isOnline: true, socketId: socket.id };
    users.set(socket.id, userData);

    socket.emit('registered', userData);
    io.emit('online_users', Array.from(users.values()).map(u => ({ id: u.id, name: u.name, isOnline: u.isOnline })));
  });

  socket.on('reconnect_user', ({ id, name }) => {
     if (bannedUsers.has(id)) {
        socket.emit('banned', { message: 'You are banned from this server.' });
        socket.disconnect();
        return;
     }
     const userData = { id, name, isOnline: true, socketId: socket.id };
     users.set(socket.id, userData);
     socket.emit('registered', userData);
     io.emit('online_users', Array.from(users.values()).map(u => ({ id: u.id, name: u.name, isOnline: u.isOnline })));
  });

  // Sending a message
  socket.on('send_message', (data) => {
    // data: { receiverId, text, isGroup }
    const sender = users.get(socket.id);
    if (!sender) return;

    const messagePayload = {
      id: generateUniqueId(),
      senderId: sender.id,
      senderName: sender.name,
      text: data.text,
      timestamp: Date.now(),
      isGroup: data.isGroup
    };

    if (data.isGroup) {
      io.emit('receive_message', messagePayload);
    } else {
      // Find receiver socket
      let receiverSocketId = null;
      for (const [sId, user] of users.entries()) {
        if (user.id === data.receiverId) {
          receiverSocketId = sId;
          break;
        }
      }

      // Send to receiver
      if (receiverSocketId) {
         io.to(receiverSocketId).emit('receive_message', messagePayload);
      }
      // Send back to sender so they see it
      socket.emit('receive_message', messagePayload);
    }
  });

  // Admin Features
  socket.on('admin_login', ({ password }) => {
    if (password === ADMIN_PASSWORD) {
      socket.emit('admin_auth_success', {
         users: Array.from(users.values()),
         bannedUsers: Array.from(bannedUsers)
      });
    } else {
      socket.emit('admin_auth_failed');
    }
  });

  socket.on('admin_ban_user', ({ id, password }) => {
     if (password !== ADMIN_PASSWORD) return;
     bannedUsers.add(id);

     // Disconnect the user
     for (const [sId, user] of users.entries()) {
        if (user.id === id) {
           io.to(sId).emit('banned', { message: 'You have been banned by an admin.' });
           const clientSocket = io.sockets.sockets.get(sId);
           if (clientSocket) {
             clientSocket.disconnect();
           }
        }
     }
     
     socket.emit('admin_update', {
         users: Array.from(users.values()),
         bannedUsers: Array.from(bannedUsers)
     });
     io.emit('online_users', Array.from(users.values()).map(u => ({ id: u.id, name: u.name, isOnline: u.isOnline })));
  });

  socket.on('admin_unban_user', ({ id, password }) => {
    if (password !== ADMIN_PASSWORD) return;
    bannedUsers.delete(id);
    socket.emit('admin_update', {
        users: Array.from(users.values()),
        bannedUsers: Array.from(bannedUsers)
    });
  });

  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      users.delete(socket.id);
      io.emit('online_users', Array.from(users.values()).map(u => ({ id: u.id, name: u.name, isOnline: u.isOnline })));
    }
    console.log('User disconnected:', socket.id);
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Socket.io Server is running on http://localhost:${PORT}`);
});
