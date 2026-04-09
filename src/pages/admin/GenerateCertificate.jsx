import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Search, Award, Download, User, Calendar, FileText, Printer } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import logo from "../../assets/logo.jpg";

const GenerateCertificate = () => {
    const { isDarkMode } = useOutletContext();
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [certificateData, setCertificateData] = useState({
        type: 'Participation',
        eventName: '',
        date: new Date().toLocaleDateString('en-GB'),
        customText: '',
    });
    const [isGenerating, setIsGenerating] = useState(false);
    const certificateRef = useRef(null);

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

    const handleDownload = async () => {
        if (!selectedUser) return alert("Please select a user first.");
        setIsGenerating(true);
        
        try {
            const canvas = await html2canvas(certificateRef.current, {
                scale: 3, // Higher scale for better quality
                useCORS: true,
                logging: false,
                backgroundColor: "#ffffff"
            });
            
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'px',
                format: [canvas.width, canvas.height]
            });
            
            pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
            pdf.save(`Certificate_${selectedUser.fullName.replace(/\s+/g, '_')}.pdf`);
        } catch (error) {
            console.error("Error generating PDF:", error);
            alert("Failed to generate PDF. Please try again.");
        } finally {
            setIsGenerating(false);
        }
    };

    const filteredUsers = users.filter((u) => 
        u.fullName.toLowerCase().includes(search.toLowerCase()) || 
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    const certificateTypes = [
        'Participation',
        'Appreciation',
        'Merit',
        'Excellence',
        'Achievement'
    ];

    return (
        <div className="flex flex-col lg:flex-row gap-8 h-full">
            {/* Left Column: Form Controls */}
            <div className={`lg:w-1/3 flex flex-col gap-6 p-6 rounded-2xl border transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#EAE2C6]'}`}>
                <div>
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <FileText className="text-[#A67C00]" /> Certificate Details
                    </h2>
                    <p className={`text-sm mb-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Fill in the details to generate an official certificate.</p>
                </div>

                {/* User Search & Selection */}
                <div className="space-y-4">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500">Select Recipient</label>
                    <div className="relative">
                        <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`} size={18} />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className={`w-full pl-10 pr-4 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none transition-colors ${isDarkMode ? 'bg-gray-700 border-gray-600 text-gray-200' : 'bg-gray-50 border-gray-200 text-gray-800'}`}
                        />
                    </div>
                    
                    <div className={`max-h-40 overflow-y-auto rounded-lg border divide-y ${isDarkMode ? 'bg-gray-900 border-gray-700 divide-gray-700' : 'bg-white border-gray-100 divide-gray-100'}`}>
                        {filteredUsers.map(user => (
                            <button
                                key={user.id}
                                onClick={() => setSelectedUser(user)}
                                className={`w-full text-left px-4 py-2 text-sm transition-colors ${selectedUser?.id === user.id ? (isDarkMode ? 'bg-gray-700 text-yellow-500' : 'bg-[#FDF6E3] text-[#A67C00]') : (isDarkMode ? 'hover:bg-gray-800 text-gray-300' : 'hover:bg-gray-50 text-gray-700')}`}
                            >
                                <div className="font-semibold">{user.fullName}</div>
                                <div className="text-xs opacity-70">{user.email}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Certificate Configuration */}
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Certificate Type</label>
                        <select
                            value={certificateData.type}
                            onChange={(e) => setCertificateData({ ...certificateData, type: e.target.value })}
                            className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                        >
                            {certificateTypes.map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Event Name</label>
                        <input
                            type="text"
                            placeholder="e.g. Blood Donation Camp 2024"
                            value={certificateData.eventName}
                            onChange={(e) => setCertificateData({ ...certificateData, eventName: e.target.value })}
                            className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Date</label>
                        <input
                            type="text"
                            placeholder="DD/MM/YYYY"
                            value={certificateData.date}
                            onChange={(e) => setCertificateData({ ...certificateData, date: e.target.value })}
                            className={`w-full px-3 py-2 rounded-lg border focus:ring-2 focus:ring-[#A67C00] outline-none ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                        />
                    </div>
                </div>

                <div className="mt-auto">
                    <button
                        onClick={handleDownload}
                        disabled={!selectedUser || isGenerating}
                        className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all shadow-md ${!selectedUser || isGenerating ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#A67C00] hover:bg-[#8A6600] text-white hover:scale-[1.02]'}`}
                    >
                        {isGenerating ? 'Generating...' : <><Download size={20} /> Download PDF</>}
                    </button>
                </div>
            </div>

            {/* Right Column: Life Preview */}
            <div className="flex-1 overflow-auto flex items-center justify-center p-4 bg-gray-100 dark:bg-gray-900 rounded-2xl border border-dashed border-gray-400 dark:border-gray-700">
                <div 
                    ref={certificateRef}
                    className="relative bg-white shadow-2xl p-0 overflow-hidden" 
                    style={{ 
                        width: '800px', 
                        height: '565px', 
                        aspectRatio: '1.414/1' 
                    }}
                >
                    {/* Ornamental Border */}
                    <div className="absolute inset-4 border-[12px] border-double border-[#A67C00]"></div>
                    <div className="absolute inset-8 border-2 border-[#A67C00]"></div>
                    
                    {/* Corners */}
                    <div className="absolute top-4 left-4 w-16 h-16 border-t-8 border-l-8 border-[#A67C00]"></div>
                    <div className="absolute top-4 right-4 w-16 h-16 border-t-8 border-r-8 border-[#A67C00]"></div>
                    <div className="absolute bottom-4 left-4 w-16 h-16 border-b-8 border-l-8 border-[#A67C00]"></div>
                    <div className="absolute bottom-4 right-4 w-16 h-16 border-b-8 border-r-8 border-[#A67C00]"></div>

                    {/* Content */}
                    <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-16 space-y-6">
                        {/* Header */}
                        <div className="flex items-center gap-4 mb-2">
                             <img src={logo} alt="YRC Logo" className="w-20 h-20 object-contain" />
                             <div className="text-left">
                                <h1 className="text-3xl font-serif font-black tracking-tighter text-[#A67C00]">YOUTH RED CROSS</h1>
                                <p className="text-xs font-bold tracking-widest text-[#3D2C1D]">SERVE HUMANITY</p>
                             </div>
                        </div>

                        <div>
                            <h2 className="text-4xl font-serif italic text-gray-800">Certificate of {certificateData.type}</h2>
                        </div>

                        <div className="space-y-4">
                            <p className="text-gray-600 text-sm italic">This is to certify that</p>
                            <h3 className="text-4xl font-serif font-bold text-[#A67C00] border-b-2 border-[#A67C00] px-4 min-w-[200px]">
                                {selectedUser ? selectedUser.fullName : "[Name of Participant]"}
                            </h3>
                            <p className="text-gray-600 text-sm max-w-lg">
                                has actively participated and demonstrated exceptional commitment in
                            </p>
                            <p className="text-xl font-bold text-[#3D2C1D]">
                                {certificateData.eventName || "[Event Name]"}
                            </p>
                            <p className="text-gray-600 text-sm">
                                organized by the Youth Red Cross on <strong>{certificateData.date}</strong>.
                            </p>
                        </div>

                        {/* Signatures */}
                        <div className="w-full flex justify-between px-12 pt-8">
                            <div className="flex flex-col items-center">
                                <div className="w-32 border-b border-gray-800 mb-1"></div>
                                <p className="text-xs font-bold text-gray-800">Coordinator</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-32 border-b border-gray-800 mb-1"></div>
                                <p className="text-xs font-bold text-gray-800">Principal / Chairman</p>
                            </div>
                        </div>
                    </div>

                    {/* Background Texture/Shading */}
                    <div className="absolute inset-0 bg-[#FDF6E3]/10 pointer-events-none"></div>
                </div>
            </div>
        </div>
    );
};

export default GenerateCertificate;
