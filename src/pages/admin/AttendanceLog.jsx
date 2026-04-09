import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Search, Printer, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

const AttendanceLog = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [attendanceData, setAttendanceData] = useState({});
    const { isDarkMode } = useOutletContext();
    const printRef = useRef();

    useEffect(() => {
        fetchUsers();
        // Load attendance from local storage if available
        const savedData = localStorage.getItem('attendance_log_33');
        if (savedData) {
            setAttendanceData(JSON.parse(savedData));
        }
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

    const toggleAttendance = (userId, day) => {
        setAttendanceData(prev => {
            const newUserAttendance = { ...(prev[userId] || {}) };
            newUserAttendance[day] = !newUserAttendance[day];
            const newData = { ...prev, [userId]: newUserAttendance };
            localStorage.setItem('attendance_log_33', JSON.stringify(newData));
            return newData;
        });
    };

    const clearAll = () => {
        if (window.confirm("Are you sure you want to clear the entire log sheet?")) {
            setAttendanceData({});
            localStorage.removeItem('attendance_log_33');
        }
    };

    const filteredUsers = users.filter((u) => 
        u.fullName.toLowerCase().includes(search.toLowerCase()) || 
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    const handlePrint = () => {
        window.print();
    };

    const days = Array.from({ length: 33 }, (_, i) => i + 1);

    return (
        <div className="flex flex-col h-full space-y-6">
            {/* Header section (Hidden on Print) */}
            <div className={`p-6 rounded-2xl shadow-sm border transition-colors print:hidden ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#EAE2C6]'}`}>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>33-Day Attendance Log</h1>
                        <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Track volunteer participation across 33 days</p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} size={18} />
                            <input
                                type="text"
                                placeholder="Search volunteers..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className={`pl-10 pr-4 py-2 rounded-full border focus:outline-none focus:ring-2 focus:ring-[#A67C00] transition-colors text-sm w-64 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200 placeholder-gray-400' : 'bg-white border-gray-200 text-gray-800'}`}
                            />
                        </div>
                        <button
                            onClick={handlePrint}
                            className="bg-[#A67C00] hover:bg-[#8A6600] text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-sm"
                        >
                            <Printer size={16} /> Print Sheet
                        </button>
                        <button
                            onClick={clearAll}
                            className={`px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors ${isDarkMode ? 'bg-red-900/20 text-red-400 hover:bg-red-900/40' : 'bg-red-50 text-red-600 hover:bg-red-100'}`}
                        >
                            <Trash2 size={16} /> Clear
                        </button>
                    </div>
                </div>
            </div>

            {/* Table section */}
            <div className={`flex-1 overflow-hidden rounded-2xl shadow-sm border transition-colors print:border-none print:shadow-none ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#EAE2C6]'}`}>
                <div className="overflow-auto h-full print:overflow-visible">
                    <table className="w-full text-left border-collapse min-w-[2000px] print:min-w-full">
                        <thead className="sticky top-0 z-10 print:static">
                            <tr className={`${isDarkMode ? 'bg-gray-900 text-transparent' : 'bg-[#3D2C1D] text-white'} text-[10px] uppercase tracking-wider transition-colors`}>
                                <th className="px-4 py-4 font-bold border-r border-gray-700 w-64 sticky left-0 z-20 print:static print:text-black">Volunteer Name</th>
                                {days.map(day => (
                                    <th key={day} className="px-2 py-4 font-bold text-center border-r border-gray-700 min-w-[45px] print:text-black print:border-black">
                                        D{day}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className={`divide-y transition-colors ${isDarkMode ? 'divide-gray-700' : 'divide-gray-100'} print:divide-black`}>
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className={`transition-colors group ${isDarkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'} print:hover:bg-transparent`}>
                                    <td className={`px-4 py-3 border-r font-medium text-sm sticky left-0 z-10 transition-colors print:static print:text-black print:border-black ${isDarkMode ? 'bg-gray-800 text-gray-200 border-gray-700' : 'bg-white text-gray-800 border-gray-200'}`}>
                                        <div className="flex items-center gap-3">
                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 print:hidden ${isDarkMode ? 'bg-gray-700 text-yellow-500' : 'bg-[#FDF6E3] text-[#A67C00]'}`}>
                                                {user.fullName.charAt(0).toUpperCase()}
                                            </div>
                                            <span className="truncate">{user.fullName}</span>
                                        </div>
                                    </td>
                                    {days.map(day => {
                                        const isPresent = attendanceData[user.id]?.[day];
                                        return (
                                            <td 
                                                key={day} 
                                                onClick={() => toggleAttendance(user.id, day)}
                                                className={`px-0 py-0 text-center border-r cursor-pointer hover:bg-opacity-80 transition-all print:border-black print:p-1 ${isPresent ? (isDarkMode ? 'bg-green-900/30' : 'bg-green-50') : ''}`}
                                            >
                                                <div className="flex items-center justify-center w-full h-10">
                                                    {isPresent ? (
                                                        <CheckCircle2 size={18} className="text-green-500 print:text-black" />
                                                    ) : (
                                                        <div className="w-4 h-4 rounded border border-gray-300 dark:border-gray-600 print:border-black"></div>
                                                    )}
                                                </div>
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))}
                            {filteredUsers.length === 0 && (
                                <tr>
                                    <td colSpan={34} className={`text-center py-12 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                                        No volunteers found matching your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Print specific styles */}
            <style dangerouslySetInnerHTML={{ __html: `
                @media print {
                    @page {
                        size: landscape;
                        margin: 1cm;
                    }
                    body * {
                        visibility: hidden;
                    }
                    .print\\:hidden {
                        display: none !important;
                    }
                    table, table * {
                        visibility: visible;
                    }
                    table {
                        position: absolute;
                        left: 0;
                        top: 0;
                        width: 100%;
                        border-collapse: collapse;
                        font-size: 8px;
                    }
                    th, td {
                        border: 1px solid black !important;
                        padding: 2px !important;
                        color: black !important;
                        background: transparent !important;
                    }
                    th {
                        background-color: #f0f0f0 !important;
                    }
                    .sticky {
                        position: static !important;
                    }
                }
            `}} />
        </div>
    );
};

export default AttendanceLog;
