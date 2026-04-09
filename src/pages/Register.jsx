import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import { ArrowLeft } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        fullName: '', email: '', password: '', phone: '', age: '', branch: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const isDarkMode = localStorage.getItem('frontendDarkMode') === 'true';

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleRegister = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await axios.post(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/auth/register`, formData);
            localStorage.setItem('userToken', res.data.token);
            navigate('/notices');
            alert("Registration successful! Welcome to the Youth Red Cross.");
        } catch (err) {
            setError(err.response?.data?.error || 'Registration failed');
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
                    <h2 className={`text-center text-3xl font-extrabold tracking-tight ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>Join as Volunteer</h2>
                    <p className={`mt-2 text-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Join the community and make a difference.</p>
                </div>
                <form className="mt-8 space-y-4" onSubmit={handleRegister}>
                    {error && (
                        <div className={`p-3 rounded-lg text-sm text-center font-medium border ${isDarkMode ? 'bg-red-900/30 text-red-400 border-red-800' : 'bg-red-50 text-red-600 border-red-200'}`}>
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="text"
                            name="fullName"
                            required
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-yellow-600 focus:border-yellow-600 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-gray-50 border-gray-300 text-gray-900'}`}
                        />
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-yellow-600 focus:border-yellow-600 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-gray-50 border-gray-300 text-gray-900'}`}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <input
                            type="tel"
                            name="phone"
                            required
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-yellow-600 focus:border-yellow-600 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-gray-50 border-gray-300 text-gray-900'}`}
                        />
                        <input
                            type="number"
                            name="age"
                            required
                            placeholder="Age"
                            min="10"
                            max="100"
                            value={formData.age}
                            onChange={handleChange}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-yellow-600 focus:border-yellow-600 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-gray-50 border-gray-300 text-gray-900'}`}
                        />
                    </div>

                    <select
                        name="branch"
                        required
                        value={formData.branch}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-yellow-600 focus:border-yellow-600 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-gray-50 border-gray-300 text-gray-900'}`}
                    >
                        <option value="" disabled>Select your Branch</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Electronics & Communication">Electronics & Communication</option>
                        <option value="Electrical & Electronics">Electrical & Electronics</option>
                        <option value="Mechanical Engineering">Mechanical Engineering</option>
                        <option value="Civil Engineering">Civil Engineering</option>
                        <option value="Automobile Engineering">Automobile Engineering</option>
                        <option value="Chemical Engineering">Chemical Engineering</option>
                        <option value="Other">Other</option>
                    </select>

                    <input
                        type="password"
                        name="password"
                        required
                        placeholder="Create Password"
                        value={formData.password}
                        onChange={handleChange}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-yellow-600 focus:border-yellow-600 ${isDarkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'bg-gray-50 border-gray-300 text-gray-900'}`}
                    />

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-[#A67C00] hover:bg-[#8A6600] focus:outline-none focus:ring-yellow-600 shadow-md disabled:opacity-50 transition-colors"
                        >
                            {loading ? 'Registering...' : 'Join Now'}
                        </button>
                    </div>

                    <p className={`text-center text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mt-4`}>
                        Already registered? <Link to="/login" className="font-semibold text-yellow-600 hover:text-yellow-500">Sign in here</Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default Register;
