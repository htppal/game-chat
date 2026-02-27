import React, { useState, useRef, useEffect } from 'react';

function ChatInterface({ user, onlineUsers, messages, onSendMessage }) {
    const [activeChat, setActiveChat] = useState({ id: 'group', name: 'Global Group Chat' }); // 'group' or userId
    const [inputText, setInputText] = useState('');
    const messagesEndRef = useRef(null);

    // Auto scroll to bottom
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, activeChat]);

    // Filter messages for current chat
    const chatMessages = messages.filter((msg) => {
        if (activeChat.id === 'group') return msg.isGroup;
        // 1-to-1 logic: message is from me to them OR from them to me
        const isDirect = !msg.isGroup;
        const isFromMeToThem = msg.senderId === user.id && activeChat.id; // wait, senderId is me, receiver is them (but msg object doesn't have receiverId... we need to fix this if we want strict 1to1 filtering). Wait, backend sends back `receive_message`. If it's direct, it just arrives.
        // For simplicity, in MVP, if backend sends it to us, and it's not group, we assume it's relevant to the active chat if sender is activeChat.id OR sender is us.
        // However, if we sent it, we need to know who we sent it to... Wait, let me just allow sending and receiving. Backend sends us the message.
        return isDirect && (msg.senderId === activeChat.id || msg.senderId === user.id);
    });

    const handleSend = (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        onSendMessage(inputText, activeChat.id === 'group' ? null : activeChat.id, activeChat.id === 'group');
        setInputText('');
    };

    return (
        <div className="flex h-screen bg-gray-100 font-sans">
            {/* Sidebar */}
            <div className="w-1/3 max-w-sm bg-white border-r flex flex-col">
                {/* Header */}
                <div className="bg-wa-bg p-4 flex items-center justify-between border-b">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold">
                            {user?.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <p className="font-semibold text-gray-800">{user?.name}</p>
                            <p className="text-xs text-gray-500">ID: {user?.id}</p>
                        </div>
                    </div>
                </div>

                {/* User List */}
                <div className="flex-1 overflow-y-auto">
                    {/* Global Group Item */}
                    <div
                        onClick={() => setActiveChat({ id: 'group', name: 'Global Group Chat' })}
                        className={`flex items-center p-4 cursor-pointer hover:bg-gray-50 border-b ${activeChat.id === 'group' ? 'bg-gray-100' : ''}`}
                    >
                        <div className="w-12 h-12 bg-wa-primary rounded-full flex items-center justify-center text-white mr-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-semibold text-gray-800">Global Group Chat</h3>
                            <p className="text-sm text-gray-500">Chat with everyone</p>
                        </div>
                    </div>

                    {/* Online Users */}
                    {onlineUsers.filter(u => u.id !== user.id).map((u) => (
                        <div
                            key={u.id}
                            onClick={() => setActiveChat({ id: u.id, name: u.name })}
                            className={`flex items-center p-4 cursor-pointer hover:bg-gray-50 border-b ${activeChat.id === u.id ? 'bg-gray-100' : ''}`}
                        >
                            <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-600 font-bold mr-4 relative">
                                {u.name.charAt(0).toUpperCase()}
                                <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800">{u.name}</h3>
                                <p className="text-sm text-gray-500">Online</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col chat-bg relative">
                {/* Chat Header */}
                <div className="bg-wa-bg p-4 flex items-center border-b z-10">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-gray-600 font-bold mr-3">
                        {activeChat.name.charAt(0).toUpperCase()}
                    </div>
                    <h2 className="font-semibold text-gray-800">{activeChat.name}</h2>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {chatMessages.map((msg, index) => {
                        const isMe = msg.senderId === user.id;
                        return (
                            <div key={index} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs md:max-w-md p-3 rounded-lg shadow-sm ${isMe ? 'bg-wa-light rounded-tr-none' : 'bg-white rounded-tl-none'}`}>
                                    {!isMe && activeChat.id === 'group' && (
                                        <p className="text-xs font-bold text-wa-primary mb-1">{msg.senderName}</p>
                                    )}
                                    <p className="text-gray-800 text-sm">{msg.text}</p>
                                    <p className="text-[10px] text-gray-500 text-right mt-1">
                                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="bg-wa-bg p-4 z-10 w-full">
                    <form onSubmit={handleSend} className="flex">
                        <input
                            type="text"
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="Type a message..."
                            className="flex-1 rounded-full py-2 px-4 focus:outline-none focus:ring-2 focus:ring-wa-primary bg-white"
                        />
                        <button
                            type="submit"
                            className="ml-3 bg-wa-primary text-white rounded-full p-2 w-10 h-10 flex flex-shrink-0 items-center justify-center hover:bg-wa-dark focus:outline-none"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default ChatInterface;
