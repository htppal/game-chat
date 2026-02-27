import React, { useState } from 'react';

function Login({ onLogin, onAdminLogin }) {
    const [name, setName] = useState('');
    const [showSettings, setShowSettings] = useState(false);
    const [adminPassword, setAdminPassword] = useState('');

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-wa-bg p-4">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md text-center">
                <img
                    src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
                    alt="WhatsApp Logo"
                    className="w-24 h-24 mx-auto mb-6"
                />
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Welcome to WhatsApp Clone</h1>

                {showSettings ? (
                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold text-wa-primary">Admin Settings</h2>
                        <input
                            type="password"
                            placeholder="Admin Password"
                            value={adminPassword}
                            onChange={(e) => setAdminPassword(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-wa-primary"
                        />
                        <button
                            onClick={() => onAdminLogin(adminPassword)}
                            className="w-full bg-wa-primary text-white py-3 rounded font-semibold hover:bg-wa-dark transition"
                        >
                            Login as Admin
                        </button>
                        <button
                            onClick={() => setShowSettings(false)}
                            className="text-gray-500 hover:text-gray-700 text-sm mt-2"
                        >
                            Back to User Login
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-wa-primary"
                        />
                        <button
                            onClick={() => name.trim() && onLogin(name)}
                            className="w-full bg-wa-primary text-white py-3 rounded font-semibold hover:bg-wa-dark transition"
                        >
                            Join Chat
                        </button>
                        <div className="mt-4 flex justify-end">
                            <button
                                onClick={() => setShowSettings(true)}
                                className="text-gray-400 hover:text-gray-600 focus:outline-none"
                                title="Settings"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Login;
