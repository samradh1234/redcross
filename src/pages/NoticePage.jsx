import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Bell, Calendar, ChevronRight, X } from 'lucide-react';

const NoticePage = () => {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedNotice, setSelectedNotice] = useState(null);
    const isDarkMode = localStorage.getItem('frontendDarkMode') === 'true';

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        try {
            const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/notices`);
            setNotices(res.data);
        } catch (err) {
            console.error('Failed to fetch notices', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`min-h-screen flex flex-col transition-colors ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-[#FDF6E3] text-gray-800'}`}>
            <Navbar />

            <main className="flex-1 max-w-4xl mx-auto w-full px-6 pt-32 pb-20">
                <Link to="/" className="inline-flex items-center text-sm font-bold text-yellow-600 hover:text-yellow-700 transition-colors mb-8 bg-yellow-50 dark:bg-yellow-900/20 px-4 py-2 rounded-full">
                    &larr; Back to Home
                </Link>
                <div className="flex items-center gap-4 mb-10">
                    <div className={`p-4 rounded-2xl ${isDarkMode ? 'bg-gray-800' : 'bg-white shadow-sm border border-yellow-200'}`}>
                        <Bell size={32} className="text-yellow-600" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold">Notice Board</h1>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Stay updated with the latest news and activities.</p>
                    </div>
                </div>

                <div className="space-y-6">
                    {loading ? (
                        <div className="text-center py-20 text-gray-400">Loading announcements...</div>
                    ) : notices.length === 0 ? (
                        <div className="text-center py-20 text-gray-400">No notices currently available.</div>
                    ) : notices.map((notice) => (
                        <div
                            key={notice.id}
                            onClick={() => setSelectedNotice(notice)}
                            className={`p-6 rounded-2xl border cursor-pointer transition-all hover:scale-[1.01] ${isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-yellow-100 shadow-sm hover:shadow-md'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-4">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${notice.isImportant
                                    ? 'bg-red-100 text-red-600'
                                    : (isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500')
                                    }`}>
                                    {notice.category}
                                </span>
                                <div className="flex items-center gap-1 text-xs text-gray-400">
                                    <Calendar size={12} />
                                    {new Date(notice.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                            <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                                {notice.isImportant && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>}
                                {notice.title}
                            </h2>
                            <p className={`text-sm leading-relaxed mb-4 line-clamp-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                {notice.content}
                            </p>
                            <button className="text-sm font-semibold text-yellow-600 hover:text-yellow-500 flex items-center">
                                View Details <ChevronRight size={16} />
                            </button>
                        </div>
                    ))}
                </div>

                {/* Notice Detail Modal */}
                {selectedNotice && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
                        <div className={`relative max-w-2xl w-full max-h-[80vh] overflow-auto p-8 rounded-3xl shadow-2xl transition-all scale-in duration-300 ${isDarkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'}`}>
                            <button
                                onClick={() => setSelectedNotice(null)}
                                className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                                <X size={24} />
                            </button>

                            <div className="flex items-center gap-2 mb-4">
                                <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase ${selectedNotice.isImportant ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                    {selectedNotice.category}
                                </span>
                                <span className="text-xs text-gray-400 flex items-center gap-1">
                                    <Calendar size={14} /> {new Date(selectedNotice.createdAt).toLocaleDateString()}
                                </span>
                            </div>

                            <h2 className="text-3xl font-extrabold mb-6 leading-tight">
                                {selectedNotice.title}
                            </h2>

                            <div className={`text-base leading-relaxed whitespace-pre-wrap ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                {selectedNotice.content}
                            </div>

                            <div className="mt-10 pt-6 border-t border-gray-100 dark:border-gray-700 text-center">
                                <button
                                    onClick={() => setSelectedNotice(null)}
                                    className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95"
                                >
                                    Close Notice
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className={`mt-12 p-8 rounded-3xl text-center border-2 border-dashed ${isDarkMode ? 'border-gray-700 bg-gray-800/50' : 'border-yellow-200 bg-yellow-50/30'}`}>
                    <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        That's all for now! New notices will appear here automatically.
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default NoticePage;
