import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { LayoutDashboard, Image as ImageIcon, Megaphone, GitBranch, ArrowLeft, Search, Moon, Sun, Award, ClipboardList } from 'lucide-react';

import logo from "../assets/logo.jpg";

const AdminLayout = () => {
    // Initial state from localStorage or default to false (light mode)
    const [isDarkMode, setIsDarkMode] = useState(() => {
        return localStorage.getItem('adminDarkMode') === 'true';
    });

    useEffect(() => {
        localStorage.setItem('adminDarkMode', isDarkMode);
    }, [isDarkMode]);

    return (
        <div className={`flex h-screen transition-colors duration-300 ${isDarkMode ? 'bg-gray-900 text-gray-100' : 'bg-[#FDF6E3] text-gray-800'}`}>
            {/* Sidebar */}
            <aside className={`w-64 border-r flex flex-col transition-colors duration-300 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#EAE2C6]'}`}>
                <div className="p-6 flex flex-col items-center">
                    <div className={`w-16 h-16 rounded-full bg-cover bg-center mb-4 border-2 ${isDarkMode ? 'border-yellow-500' : 'border-yellow-600'}`} style={{ backgroundImage: `url(${logo})` }}></div>
                    <h2 className={`text-xl font-bold uppercase tracking-widest text-center mt-2 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>YOUTH RED CROSS</h2>
                </div>

                <nav className="flex-1 px-4 py-8 space-y-2">
                    <NavLink to="/admin/dashboard" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? (isDarkMode ? 'bg-gray-700 text-yellow-500 font-semibold' : 'bg-[#FDF6E3] text-[#A67C00] font-semibold') : (isDarkMode ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200' : 'text-gray-600 hover:bg-gray-50')}`}>
                        <LayoutDashboard size={20} /> Dashboard
                    </NavLink>
                    <NavLink to="/admin/gallery" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? (isDarkMode ? 'bg-gray-700 text-yellow-500 font-semibold' : 'bg-[#FDF6E3] text-[#A67C00] font-semibold') : (isDarkMode ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200' : 'text-gray-600 hover:bg-gray-50')}`}>
                        <ImageIcon size={20} /> Upload Images
                    </NavLink>

                    <NavLink to="/admin/notices" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? (isDarkMode ? 'bg-gray-700 text-yellow-500 font-semibold' : 'bg-[#FDF6E3] text-[#A67C00] font-semibold') : (isDarkMode ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200' : 'text-gray-600 hover:bg-gray-50')}`}>
                        <Megaphone size={20} /> Manage Notices
                    </NavLink>

                    <NavLink to="/admin/branches" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? (isDarkMode ? 'bg-gray-700 text-yellow-500 font-semibold' : 'bg-[#FDF6E3] text-[#A67C00] font-semibold') : (isDarkMode ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200' : 'text-gray-600 hover:bg-gray-50')}`}>
                        <GitBranch size={20} /> Branches
                    </NavLink>
                    <NavLink to="/admin/certificate" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? (isDarkMode ? 'bg-gray-700 text-yellow-500 font-semibold' : 'bg-[#FDF6E3] text-[#A67C00] font-semibold') : (isDarkMode ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200' : 'text-gray-600 hover:bg-gray-50')}`}>
                        <Award size={20} /> Certificates
                    </NavLink>
                    <NavLink to="/admin/attendance" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${isActive ? (isDarkMode ? 'bg-gray-700 text-yellow-500 font-semibold' : 'bg-[#FDF6E3] text-[#A67C00] font-semibold') : (isDarkMode ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200' : 'text-gray-600 hover:bg-gray-50')}`}>
                        <ClipboardList size={20} /> Attendance Log
                    </NavLink>
                </nav>

                <div className={`p-4 border-t ${isDarkMode ? 'border-gray-700' : 'border-[#EAE2C6]'}`}>
                    <Link to="/" className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors font-medium ${isDarkMode ? 'text-gray-400 hover:bg-gray-700 hover:text-gray-200' : 'text-slate-600 hover:bg-slate-50'}`}>
                        <ArrowLeft size={20} /> Back to Website
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Topbar */}
                <header className="h-20 flex items-center justify-end px-8 gap-6 border-b border-transparent">
                    <button className={`transition-colors ${isDarkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}><Search size={20} /></button>
                    <button
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className={`transition-colors ${isDarkMode ? 'text-yellow-400 hover:text-yellow-300' : 'text-gray-400 hover:text-gray-600'}`}
                        title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <div className={`flex items-center gap-3 border-l pl-6 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                        <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Admin</span>
                        <button
                            onClick={() => {
                                localStorage.removeItem('adminToken');
                                window.location.href = '/admin/login';
                            }}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${isDarkMode ? 'bg-red-900/30 text-red-400 hover:bg-red-900/50' : 'bg-red-50 text-red-600 hover:bg-red-100'}`}
                        >
                            Logout
                        </button>
                    </div>
                </header>

                {/* Page Content */}
                <div className="flex-1 overflow-auto p-8">
                    <Outlet context={{ isDarkMode }} />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
