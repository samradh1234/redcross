import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Megaphone, Trash2, Plus, Calendar, AlertCircle } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

const ManageNotices = () => {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newNotice, setNewNotice] = useState({ title: '', content: '', category: 'General', isImportant: false });
    const [isAdding, setIsAdding] = useState(false);
    const { isDarkMode } = useOutletContext();

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/notices`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setNotices(res.data);
        } catch (err) {
            console.error('Failed to fetch notices', err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddNotice = async (e) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem('adminToken');
            console.log('Using Admin Token:', token ? 'Found' : 'Missing');
            if (!token) {
                alert("Session expired. Please log in again.");
                return;
            }
            const res = await axios.post(`${process.env.REACT_APP_API_URL}/api/admin/notices`, newNotice, {
                headers: { Authorization: `Bearer ${token}` }
            });
            console.log('Notice Result:', res.data);
            setNewNotice({ title: '', content: '', category: 'General', isImportant: false });
            setIsAdding(false);
            fetchNotices();
        } catch (err) {
            console.error('Add notice error details:', err.response || err);
            const msg = err.response?.data?.error || err.message;
            const status = err.response?.status || 'Network Error';
            alert(`FAILED TO ADD NOTICE\nStatus: ${status}\nReason: ${msg}`);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this notice?')) return;
        try {
            const token = localStorage.getItem('adminToken');
            await axios.delete(`${process.env.REACT_APP_API_URL}/api/admin/notices/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchNotices();
        } catch (err) {
            alert('Failed to delete notice');
        }
    };

    return (
        <div className="flex flex-col h-full space-y-6">
            <div className="flex justify-between items-center bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-yellow-200 dark:border-gray-700">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                        <Megaphone className="text-yellow-600" /> Manage Notices
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">Create and delete official announcements for volunteers.</p>
                </div>
                <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="bg-[#A67C00] hover:bg-[#8A6600] text-white px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-colors"
                >
                    <Plus size={18} /> {isAdding ? 'Cancel' : 'New Notice'}
                </button>
            </div>

            {isAdding && (
                <div className={`p-8 rounded-2xl border-2 border-dashed transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-yellow-200 shadow-xl'}`}>
                    <form onSubmit={handleAddNotice} className="space-y-4 max-w-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Title</label>
                                <input
                                    required
                                    type="text"
                                    placeholder="e.g., Blood Donation Camp"
                                    value={newNotice.title}
                                    onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                                    className={`w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-yellow-600 outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Category</label>
                                <select
                                    value={newNotice.category}
                                    onChange={(e) => setNewNotice({ ...newNotice, category: e.target.value })}
                                    className={`w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-yellow-600 outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                >
                                    <option value="General">General</option>
                                    <option value="Event">Event</option>
                                    <option value="Emergency">Emergency</option>
                                    <option value="Training">Training</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase text-gray-500 mb-2">Announcement Content</label>
                            <textarea
                                required
                                rows="4"
                                placeholder="Describe the announcement in detail..."
                                value={newNotice.content}
                                onChange={(e) => setNewNotice({ ...newNotice, content: e.target.value })}
                                className={`w-full px-4 py-2 rounded-xl border focus:ring-2 focus:ring-yellow-600 outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                            ></textarea>
                        </div>
                        <div className="flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="important"
                                checked={newNotice.isImportant}
                                onChange={(e) => setNewNotice({ ...newNotice, isImportant: e.target.checked })}
                                className="w-4 h-4 text-yellow-600 rounded bg-gray-100 border-gray-300 focus:ring-yellow-500"
                            />
                            <label htmlFor="important" className="text-sm font-medium text-gray-600 dark:text-gray-400 flex items-center gap-1">
                                <AlertCircle size={14} className="text-red-500" /> Mark as Important
                            </label>
                        </div>
                        <button type="submit" className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95">
                            Post Announcement
                        </button>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 gap-4 overflow-auto pb-10">
                {loading ? (
                    <div className="text-center py-20 text-gray-500">Loading notices...</div>
                ) : notices.length === 0 ? (
                    <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700 text-gray-400">
                        No notices posted yet.
                    </div>
                ) : (
                    notices.map((notice) => (
                        <div key={notice.id} className={`group flex justify-between items-center p-6 rounded-2xl border transition-all ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-yellow-600/50' : 'bg-white border-yellow-50 hover:border-yellow-200 shadow-sm'}`}>
                            <div className="flex gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${notice.isImportant ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                    <Megaphone size={18} />
                                </div>
                                <div>
                                    <h3 className="font-bold flex items-center gap-2">
                                        {notice.title}
                                        {notice.isImportant && <span className="bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded uppercase">Urgent</span>}
                                    </h3>
                                    <p className="text-sm text-gray-500 line-clamp-1 mt-0.5">{notice.content}</p>
                                    <div className="flex items-center gap-3 mt-2">
                                        <span className="text-[10px] bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded text-gray-500">{notice.category}</span>
                                        <span className="text-[10px] text-gray-400 flex items-center gap-1"><Calendar size={10} /> {new Date(notice.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => handleDelete(notice.id)}
                                className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg transition-all"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ManageNotices;
