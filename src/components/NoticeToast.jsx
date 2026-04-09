import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Megaphone, X, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

const NoticeToast = () => {
    const [latestNotice, setLatestNotice] = useState(null);
    const [isVisible, setIsVisible] = useState(false);
    const isDarkMode = localStorage.getItem('frontendDarkMode') === 'true';

    useEffect(() => {
        const fetchLatestNotice = async () => {
            try {
                const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/notices`);
                if (res.data.length > 0) {
                    const latest = res.data[0];
                    // Only show if it matches some criteria (e.g., recent or marked important)
                    // Or just show the absolute latest one once per session
                    const seenNoticeId = sessionStorage.getItem('lastSeenNoticeId');
                    if (seenNoticeId !== String(latest.id)) {
                        setLatestNotice(latest);
                        setIsVisible(true);
                    }
                }
            } catch (err) {
                console.error('Failed to fetch latest notice for toast', err);
            }
        };

        fetchLatestNotice();
    }, []);

    const closeToast = () => {
        setIsVisible(false);
        if (latestNotice) {
            sessionStorage.setItem('lastSeenNoticeId', latestNotice.id);
        }
    };

    if (!isVisible || !latestNotice) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[100] max-w-sm w-full animate-in slide-in-from-right-full duration-500">
            <div className={`p-5 rounded-2xl shadow-2xl border-2 transition-all ${isDarkMode
                    ? 'bg-gray-800 border-yellow-600/30 text-gray-100'
                    : 'bg-white border-yellow-100 text-gray-800'
                }`}>
                <button
                    onClick={closeToast}
                    className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                    <X size={16} className="text-gray-400" />
                </button>

                <div className="flex gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${latestNotice.isImportant ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-yellow-100 text-yellow-600'
                        }`}>
                        <Bell size={24} />
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-600">New Announcement</span>
                            {latestNotice.isImportant && <span className="bg-red-500 text-white text-[8px] px-1.5 py-0.5 rounded uppercase font-bold">Urgent</span>}
                        </div>
                        <h4 className="font-bold text-sm truncate pr-4">{latestNotice.title}</h4>
                        <p className={`text-xs mt-1 line-clamp-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {latestNotice.content}
                        </p>
                        <div className="mt-3 flex gap-3">
                            <Link
                                to="/notices"
                                onClick={closeToast}
                                className="text-xs font-bold text-yellow-600 hover:text-yellow-500 transition-colors"
                            >
                                Read More
                            </Link>
                            <button
                                onClick={closeToast}
                                className="text-xs font-medium text-gray-400 hover:text-gray-600 transition-colors"
                            >
                                Maybe later
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NoticeToast;
