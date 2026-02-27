import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import Login from './Login';
import ChatInterface from './ChatInterface';
import AdminPanel from './AdminPanel';

// Assuming backend runs on the same IP but port 3000
const socket = io('http://localhost:3000');

function App() {
    const [user, setUser] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState([]);
    const [messages, setMessages] = useState([]);
    const [view, setView] = useState('login'); // 'login', 'chat', 'admin'
    const [adminData, setAdminData] = useState(null);

    useEffect(() => {
        socket.on('registered', (userData) => {
            setUser(userData);
            setView('chat');
        });

        socket.on('online_users', (users) => {
            setOnlineUsers(users);
        });

        socket.on('receive_message', (msg) => {
            setMessages((prev) => [...prev, msg]);
        });

        socket.on('banned', ({ message }) => {
            alert(message);
            setUser(null);
            setView('login');
        });

        socket.on('admin_auth_success', (data) => {
            setAdminData(data);
            setView('admin');
        });

        socket.on('admin_auth_failed', () => {
            alert('Invalid admin password');
        });

        socket.on('admin_update', (data) => {
            setAdminData(data);
        });

        return () => {
            socket.off('registered');
            socket.off('online_users');
            socket.off('receive_message');
            socket.off('banned');
            socket.off('admin_auth_success');
            socket.off('admin_auth_failed');
            socket.off('admin_update');
        };
    }, []);

    const handleLogin = (name) => {
        socket.emit('register', { name });
    };

    const handleAdminLogin = (password) => {
        socket.emit('admin_login', { password });
    };

    const sendMessage = (text, receiverId, isGroup) => {
        socket.emit('send_message', { text, receiverId, isGroup });
    };

    const banUser = (id, password) => {
        socket.emit('admin_ban_user', { id, password });
    };

    const unbanUser = (id, password) => {
        socket.emit('admin_unban_user', { id, password });
    };

    if (view === 'login') {
        return <Login onLogin={handleLogin} onAdminLogin={handleAdminLogin} />;
    }

    if (view === 'admin') {
        return <AdminPanel adminData={adminData} onBan={banUser} onUnban={unbanUser} onBack={() => setView('login')} />;
    }

    return (
        <ChatInterface
            user={user}
            onlineUsers={onlineUsers}
            messages={messages}
            onSendMessage={sendMessage}
        />
    );
}

export default App;
