import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useOutletContext } from 'react-router-dom';
import { GitBranch, Users, ArrowRight, User } from 'lucide-react';

const Branches = () => {
    const [stats, setStats] = useState([]);
    const [selectedBranch, setSelectedBranch] = useState(null);
    const [branchUsers, setBranchUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const { isDarkMode } = useOutletContext();

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/branches-stats`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setStats(res.data);
        } catch (err) {
            console.error('Failed to fetch stats', err);
        }
    };

    const fetchBranchUsers = async (branchName) => {
        setLoading(true);
        setSelectedBranch(branchName);
        try {
            const token = localStorage.getItem('adminToken');
            // We use the existing users endpoint and filter locally for simplicity, 
            // or we can add a specific filtered endpoint.
            // Let's filter the existing users list if we had it, but stats only gives counts.
            // To get users by branch, let's fetch ALL users and filter for this branch.
            const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/users`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const filtered = res.data.filter(u => u.branch === branchName);
            setBranchUsers(filtered);
        } catch (err) {
            console.error('Failed to fetch branch users', err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className={`text-2xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Volunteer Branches</h1>
                    <p className={`text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Monitor volunteer distribution across departments.</p>
                </div>
                <div className={`p-3 rounded-full ${isDarkMode ? 'bg-gray-800' : 'bg-white shadow-sm border border-[#EAE2C6]'}`}>
                    <GitBranch className="text-yellow-600" size={24} />
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {stats.length === 0 ? (
                    <div className={`col-span-full text-center py-12 rounded-xl border-2 border-dashed ${isDarkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}>
                        <Users className="mx-auto h-12 w-12 text-gray-400 mb-2" />
                        <p className={isDarkMode ? 'text-gray-400' : 'text-gray-500'}>No volunteers found in any branch yet.</p>
                    </div>
                ) : stats.map((item) => (
                    <button
                        key={item.branch}
                        onClick={() => fetchBranchUsers(item.branch)}
                        className={`p-6 rounded-2xl border text-left transition-all hover:scale-[1.02] ${selectedBranch === item.branch
                                ? (isDarkMode ? 'bg-gray-700 border-yellow-500' : 'bg-yellow-50 border-yellow-600')
                                : (isDarkMode ? 'bg-gray-800 border-gray-700 hover:border-gray-600' : 'bg-white border-[#EAE2C6] hover:shadow-md')
                            }`}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-gray-900' : 'bg-yellow-100'}`}>
                                <Users size={20} className="text-yellow-600" />
                            </div>
                            <ArrowRight size={18} className={isDarkMode ? 'text-gray-600' : 'text-gray-400'} />
                        </div>
                        <h3 className={`font-semibold text-lg ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>{item.branch}</h3>
                        <p className={`text-2xl font-bold mt-2 ${isDarkMode ? 'text-yellow-500' : 'text-yellow-600'}`}>{item.count}</p>
                        <p className={`text-xs uppercase tracking-wider ${isDarkMode ? 'text-gray-500' : 'text-gray-400'} mt-1`}>Active Volunteers</p>
                    </button>
                ))}
            </div>

            {/* Detailed Branch View */}
            {selectedBranch && (
                <div className={`rounded-2xl border shadow-sm overflow-hidden transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#EAE2C6]'}`}>
                    <div className="p-6 border-b border-transparent flex justify-between items-center">
                        <h2 className={`text-xl font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>
                            {selectedBranch} Volunteers
                        </h2>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${isDarkMode ? 'bg-gray-700 text-yellow-500' : 'bg-yellow-100 text-yellow-700'}`}>
                            {branchUsers.length} Members
                        </span>
                    </div>

                    {loading ? (
                        <div className="p-12 text-center text-gray-500">Loading volunteers...</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className={isDarkMode ? 'bg-gray-900/50' : 'bg-gray-50'}>
                                    <tr>
                                        <th className={`px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Name</th>
                                        <th className={`px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Email</th>
                                        <th className={`px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Phone</th>
                                        <th className={`px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Age</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-transparent">
                                    {branchUsers.map((user) => (
                                        <tr key={user.id} className={`transition-colors ${isDarkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50'}`}>
                                            <td className="px-6 py-4 flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${isDarkMode ? 'bg-gray-700 text-yellow-500' : 'bg-yellow-100 text-yellow-600'}`}>
                                                    {user.fullName.charAt(0)}
                                                </div>
                                                <span className={`font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>{user.fullName}</span>
                                            </td>
                                            <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{user.email}</td>
                                            <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{user.phone || '-'}</td>
                                            <td className={`px-6 py-4 text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{user.age || '-'}</td>
                                        </tr>
                                    ))}
                                    {branchUsers.length === 0 && (
                                        <tr>
                                            <td colSpan="4" className="px-6 py-12 text-center text-gray-500 italic">No volunteers registered in this branch yet.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Branches;
