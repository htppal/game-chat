import React, { useState } from 'react';

function AdminPanel({ adminData, onBan, onUnban, onBack }) {
    const [password, setPassword] = useState('15963'); // Keep it cached for actions

    if (!adminData) return <div>Loading...</div>;

    const { users, bannedUsers } = adminData;

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="bg-wa-dark p-6 text-white flex justify-between items-center">
                    <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                    <button onClick={onBack} className="bg-white text-wa-dark px-4 py-2 rounded font-semibold">Logout</button>
                </div>

                <div className="p-6">
                    <div className="grid grid-cols-2 gap-6">
                        {/* Active Users */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4 text-gray-800">Active Users ({users.length})</h2>
                            <div className="space-y-3">
                                {users.map((u) => (
                                    <div key={u.id} className="flex justify-between items-center bg-gray-50 p-3 rounded border border-gray-200">
                                        <div>
                                            <span className="font-medium">{u.name}</span>
                                            <span className="text-xs text-gray-500 ml-2">(ID: {u.id})</span>
                                        </div>
                                        <button
                                            onClick={() => onBan(u.id, password)}
                                            className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                                        >
                                            Ban
                                        </button>
                                    </div>
                                ))}
                                {users.length === 0 && <p className="text-gray-500 text-sm">No active users.</p>}
                            </div>
                        </div>

                        {/* Banned Users */}
                        <div>
                            <h2 className="text-xl font-semibold mb-4 text-gray-800">Banned Users ({bannedUsers.length})</h2>
                            <div className="space-y-3">
                                {bannedUsers.map((id) => (
                                    <div key={id} className="flex justify-between items-center bg-red-50 p-3 rounded border border-red-200">
                                        <span className="font-medium text-red-700">{id}</span>
                                        <button
                                            onClick={() => onUnban(id, password)}
                                            className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                                        >
                                            Unban
                                        </button>
                                    </div>
                                ))}
                                {bannedUsers.length === 0 && <p className="text-gray-500 text-sm">No banned users.</p>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminPanel;
