import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Plus, Edit2, Trash2 } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

const Dashboard = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [editingUser, setEditingUser] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formLoading, setFormLoading] = useState(false);
    const { isDarkMode } = useOutletContext();

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/users`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUsers(res.data);
        } catch (err) {
            console.error('Failed to fetch users', err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this volunteer?")) return;
        try {
            const token = localStorage.getItem('adminToken');
            await axios.delete(`${process.env.REACT_APP_API_URL}/api/admin/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchUsers(); // Refresh list
        } catch (err) {
            alert("Failed to delete user");
        }
    };

    const handleEdit = (user) => {
        setEditingUser({ ...user });
        setIsModalOpen(true);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        setFormLoading(true);
        try {
            const token = localStorage.getItem('adminToken');
            if (editingUser.id) {
                // Update
                await axios.put(`${process.env.REACT_APP_API_URL}/api/admin/users/${editingUser.id}`, editingUser, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                // Create (Add User button)
                await axios.post(`${process.env.REACT_APP_API_URL}/api/admin/users`, editingUser, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            }
            setIsModalOpen(false);
            fetchUsers();
        } catch (err) {
            alert(err.response?.data?.error || "Failed to save user");
        } finally {
            setFormLoading(false);
        }
    };

    const filteredUsers = users.filter((u) => u.fullName.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className={`rounded-2xl shadow-sm border overflow-hidden flex flex-col h-full transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#EAE2C6]'}`}>
            {/* Header Bar */}
            <div className={`p-6 flex justify-between items-center border-b transition-colors ${isDarkMode ? 'border-gray-700' : 'border-[#EAE2C6]'}`}>
                <div className="relative w-64">
                    <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} size={18} />
                    <input
                        type="text"
                        placeholder="Search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className={`w-full pl-10 pr-4 py-2 rounded-full border focus:outline-none focus:ring-2 focus:ring-[#A67C00] transition-colors text-sm ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400' : 'bg-white border-gray-200 text-gray-800'}`}
                    />
                </div>
                <button
                    onClick={() => handleEdit({ fullName: '', email: '', phone: '', age: '', branch: '', role: 'user' })}
                    className="bg-[#A67C00] hover:bg-[#8A6600] text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors shadow-sm"
                >
                    <Plus size={16} /> Add User
                </button>
            </div>

            {/* Table */}
            <div className="flex-1 overflow-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className={`${isDarkMode ? 'bg-gray-900 text-gray-300' : 'bg-[#3D2C1D] text-white'} text-xs uppercase tracking-wider transition-colors`}>
                            <th className="px-6 py-4 font-medium rounded-tl-lg">Selection</th>
                            <th className="px-6 py-4 font-medium">Full Name</th>
                            <th className="px-6 py-4 font-medium">Email</th>
                            <th className="px-4 py-4 font-medium">Phone</th>
                            <th className="px-4 py-4 font-medium">Age</th>
                            <th className="px-6 py-4 font-medium">Branch</th>
                            <th className="px-6 py-4 font-medium text-right rounded-tr-lg">Actions</th>
                        </tr>
                    </thead>
                    <tbody className={`divide-y transition-colors ${isDarkMode ? 'divide-gray-700' : 'divide-gray-100'}`}>
                        {filteredUsers.map((user) => (
                            <tr key={user.id} className={`transition-colors group ${isDarkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}>
                                <td className="px-6 py-4">
                                    <input type="checkbox" className="rounded border-gray-300 text-[#A67C00] focus:ring-[#A67C00]" />
                                </td>
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${isDarkMode ? 'bg-gray-700 text-yellow-500' : 'bg-[#FDF6E3] text-[#A67C00]'}`}>
                                        {user.fullName.charAt(0).toUpperCase()}
                                    </div>
                                    <span className={`text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{user.fullName}</span>
                                </td>
                                <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{user.email}</td>
                                <td className={`px-4 py-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{user.phone || '-'}</td>
                                <td className={`px-4 py-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{user.age || '-'}</td>
                                <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{user.branch || '-'}</td>
                                <td className="px-6 py-4 text-right space-x-3">
                                    <button
                                        onClick={() => handleEdit(user)}
                                        className={`${isDarkMode ? 'text-gray-500 hover:text-blue-400' : 'text-gray-400 hover:text-blue-500'} transition-colors`}
                                    >
                                        <Edit2 size={16} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(user.id)}
                                        className={`${isDarkMode ? 'text-gray-500 hover:text-red-400' : 'text-gray-400 hover:text-red-500'} transition-colors`}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {filteredUsers.length === 0 && (
                            <tr>
                                <td colSpan="7" className={`text-center py-8 ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>No users found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal for Add/Edit */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className={`w-full max-w-md rounded-2xl shadow-2xl transition-colors ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'}`}>
                        <div className="p-6 border-b border-transparent">
                            <h2 className="text-xl font-bold">{editingUser.id ? 'Edit Volunteer' : 'Add New Volunteer'}</h2>
                        </div>
                        <form onSubmit={handleSave} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Full Name</label>
                                <input
                                    required
                                    type="text"
                                    value={editingUser.fullName}
                                    onChange={(e) => setEditingUser({ ...editingUser, fullName: e.target.value })}
                                    className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Email</label>
                                <input
                                    required
                                    type="email"
                                    value={editingUser.email}
                                    onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
                                    className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Phone</label>
                                    <input
                                        type="text"
                                        value={editingUser.phone || ''}
                                        onChange={(e) => setEditingUser({ ...editingUser, phone: e.target.value })}
                                        className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Age</label>
                                    <input
                                        type="number"
                                        value={editingUser.age || ''}
                                        onChange={(e) => setEditingUser({ ...editingUser, age: e.target.value })}
                                        className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Branch</label>
                                <select
                                    value={editingUser.branch || ''}
                                    onChange={(e) => setEditingUser({ ...editingUser, branch: e.target.value })}
                                    className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                >
                                    <option value="" disabled>Select Branch</option>
                                    <option value="Computer Science">Computer Science</option>
                                    <option value="Electronics & Communication">Electronics & Communication</option>
                                    <option value="Electrical & Electronics">Electrical & Electronics</option>
                                    <option value="Mechanical Engineering">Mechanical Engineering</option>
                                    <option value="Civil Engineering">Civil Engineering</option>
                                    <option value="Automobile Engineering">Automobile Engineering</option>
                                    <option value="Chemical Engineering">Chemical Engineering</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Role</label>
                                <select
                                    value={editingUser.role}
                                    onChange={(e) => setEditingUser({ ...editingUser, role: e.target.value })}
                                    className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                >
                                    <option value="user">User/Volunteer</option>
                                    <option value="admin">Administrator</option>
                                </select>
                            </div>

                            {!editingUser.id && (
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Temporary Password</label>
                                    <input
                                        type="text"
                                        placeholder="Default: 12345678"
                                        onChange={(e) => setEditingUser({ ...editingUser, password: e.target.value })}
                                        className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                    />
                                </div>
                            )}

                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={formLoading}
                                    className="bg-[#A67C00] hover:bg-[#8A6600] text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors shadow-md disabled:opacity-50"
                                >
                                    {formLoading ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
