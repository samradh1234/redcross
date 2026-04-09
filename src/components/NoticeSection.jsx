import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Bell, Calendar, ChevronRight, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const NoticeSection = () => {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const isDarkMode = localStorage.getItem('frontendDarkMode') === 'true';

    useEffect(() => {
        const fetchNotices = async () => {
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/notices`);
                setNotices(res.data.slice(0, 3)); // Only show top 3
            } catch (err) {
                console.error('Failed to fetch notices for home', err);
            } finally {
                setLoading(false);
            }
        };
        fetchNotices();
    }, []);

    if (!loading && notices.length === 0) return null;

    return (
        <section id="notices" className={`py-20 px-6 transition-colors ${isDarkMode ? 'bg-gray-900' : 'bg-[#FFFBF2]'}`}>
            <div className="max-w-6xl mx-auto text-center mb-16">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex justify-center mb-4"
                >
                    <span className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                        <Bell size={14} /> Updates
                    </span>
                </motion.div>
                <h2 className={`text-4xl font-extrabold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Notice Board</h2>
                <div className="w-24 h-1.5 bg-yellow-600 mx-auto rounded-full"></div>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {loading ? (
                    [1, 2, 3].map(i => (
                        <div key={i} className={`h-64 rounded-3xl animate-pulse ${isDarkMode ? 'bg-gray-800' : 'bg-gray-100'}`}></div>
                    ))
                ) : (
                    notices.map((notice, index) => (
                        <motion.div
                            key={notice.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`p-8 rounded-3xl border transition-all hover:shadow-xl group hover:scale-[1.02] ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-yellow-50 shadow-sm'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-6">
                                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${notice.isImportant ? 'bg-red-100 text-red-600' : (isDarkMode ? 'bg-gray-700 text-gray-400' : 'bg-gray-100 text-gray-500')
                                    }`}>
                                    {notice.category}
                                </span>
                                <div className="text-xs text-gray-400 font-medium">
                                    {new Date(notice.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                            <h3 className={`text-xl font-bold mb-3 line-clamp-2 leading-tight ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>
                                {notice.title}
                            </h3>
                            <p className={`text-sm mb-6 line-clamp-3 leading-relaxed ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                                {notice.content}
                            </p>
                            <Link
                                to="/notices"
                                className="inline-flex items-center text-sm font-bold text-yellow-600 group-hover:text-yellow-500 transition-colors"
                            >
                                Read More <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={16} />
                            </Link>
                        </motion.div>
                    ))
                )}
            </div>

            <div className="max-w-6xl mx-auto text-center mt-12">
                <Link
                    to="/notices"
                    className={`inline-flex items-center gap-2 px-8 py-3 rounded-full font-bold transition-all ${isDarkMode ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-white text-yellow-700 shadow-md border border-yellow-100 hover:shadow-lg'
                        }`}
                >
                    View All Announcements <ChevronRight size={18} />
                </Link>
            </div>
        </section>
    );
};

export default NoticeSection;
