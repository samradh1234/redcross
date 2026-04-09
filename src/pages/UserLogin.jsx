import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import { ArrowLeft } from 'lucide-react';

const UserLogin = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const isDarkMode = localStorage.getItem('frontendDarkMode') === 'true';

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/auth/login`, {
                email,
                password
            });

            // Conditional UI redirect based on role
            if (res.data.user.role === 'admin') {
                localStorage.setItem('adminToken', res.data.token);
                navigate('/admin/dashboard');
            } else {
                localStorage.setItem('userToken', res.data.token);
                navigate('/notices');
                alert(`Welcome back, ${res.data.user.fullName}!`);
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors ${isDarkMode ? 'bg-gray-900' : 'bg-[#FDF6E3]'}`}>
            <div className="absolute top-8 left-8">
                <Link to="/" className={`flex items-center gap-2 font-medium ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-black'} transition-colors`}>
                    <ArrowLeft size={20} /> Back to Home
                </Link>
            </div>

            <div className={`max-w-md w-full space-y-8 p-10 rounded-2xl shadow-xl border transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#EAE2C6]'}`}>
                <div className="flex flex-col items-center">
                    <img className={`mx-auto h-20 w-auto rounded-full border-2 mb-4 ${isDarkMode ? 'border-yellow-500' : 'border-yellow-600'}`} src={logo} alt="Youth Red Cross" />
                    <h2 className={`text-center text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Member Login</h2>
                    <p className={`mt-2 text-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Sign in to access your dashboard and notices</p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleLogin}>
                    {error && (
                        <div className={`p-3 rounded-lg text-sm text-center font-medium border ${isDarkMode ? 'bg-red-900/30 text-red-400 border-red-800' : 'bg-red-50 text-red-600 border-red-200'}`}>
                            {error}
                        </div>
                    )}
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label className="sr-only">Email address</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className={`appearance-none rounded-none relative block w-full px-3 py-3 border focus:outline-none focus:ring-yellow-600 focus:border-yellow-600 focus:z-10 sm:text-sm rounded-t-md transition-colors ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                                placeholder="Email address"
                            />
                        </div>
                        <div>
                            <label className="sr-only">Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={`appearance-none rounded-none relative block w-full px-3 py-3 border focus:outline-none focus:ring-yellow-600 focus:border-yellow-600 focus:z-10 sm:text-sm rounded-b-md transition-colors ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'}`}
                                placeholder="Password"
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#A67C00] hover:bg-[#8A6600] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-600 transition-colors shadow-md disabled:opacity-50"
                        >
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </div>

                    <p className={`text-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mt-4`}>
                        Don't have an account? <Link to="/register" className="font-semibold text-yellow-600 hover:text-yellow-500">Sign up here</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default UserLogin;
