import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Upload, Trash2, Image as ImageIcon } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';

const UploadImages = () => {
    const [images, setImages] = useState([]);
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const { isDarkMode } = useOutletContext();

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const token = localStorage.getItem('adminToken');
            const res = await axios.get(`${process.env.REACT_APP_API_URL}/api/gallery`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setImages(res.data);
        } catch (err) {
            console.error('Failed to fetch images', err);
        }
    };

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);
        setLoading(true);

        try {
            const token = localStorage.getItem('adminToken');
            await axios.post(`${process.env.REACT_APP_API_URL}/api/gallery`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${token}`
                }
            });
            setFile(null);
            fetchImages();
        } catch (err) {
            console.error('Upload failed', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem('adminToken');
            await axios.delete(`${process.env.REACT_APP_API_URL}/api/gallery/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchImages();
        } catch (err) {
            console.error('Failed to delete image', err);
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Upload Section */}
            <div className={`rounded-xl shadow-sm border p-6 transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#EAE2C6]'}`}>
                <h2 className={`text-lg font-semibold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Upload Media (Image or Video)</h2>
                <form onSubmit={handleUpload} className="flex gap-4 items-center">
                    <div className="flex-1">
                        <label className={`flex justify-center w-full h-32 px-4 transition border-2 border-dashed rounded-xl appearance-none cursor-pointer hover:border-gray-400 focus:outline-none ${isDarkMode ? 'bg-gray-900 border-gray-600 border-gray-500' : 'bg-white border-gray-300'}`}>
                            <span className="flex items-center space-x-2">
                                <Upload className={`w-6 h-6 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`} />
                                <span className={`font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                                    {file ? file.name : "Drop files to Attach, or browse"}
                                </span>
                            </span>
                            <input type="file" name="file_upload" className="sr-only" accept="image/*,video/*" onChange={(e) => setFile(e.target.files[0])} />
                        </label>
                    </div>
                    <button
                        type="submit"
                        disabled={!file || loading}
                        className={`px-8 h-32 rounded-xl text-white font-semibold transition-colors disabled:opacity-50 flex flex-col items-center justify-center gap-2 ${isDarkMode ? 'bg-[#A67C00] hover:bg-[#8A6600]' : 'bg-[#A67C00] hover:bg-[#8A6600]'}`}
                    >
                        <ImageIcon size={24} />
                        {loading ? 'Uploading...' : 'Upload'}
                    </button>
                </form>
            </div>

            {/* Gallery Grid */}
            <div className={`rounded-xl shadow-sm border p-6 transition-colors ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-[#EAE2C6]'}`}>
                <h2 className={`text-lg font-semibold mb-6 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Media Gallery</h2>
                {images.length === 0 ? (
                    <div className={`text-center py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                        <p>No media uploaded yet.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {images.map(img => {
                            const isVideo = img.filepath.match(/\.(mp4|webm|ogg|mov)$/i);
                            return (
                                <div key={img.id} className={`group relative rounded-lg overflow-hidden border shadow-sm transition-all hover:shadow-md ${isDarkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'}`}>
                                    {isVideo ? (
                                        <video
                                            src={`${process.env.REACT_APP_API_URL}${img.filepath}`}
                                            className="w-full h-48 object-cover transition-transform group-hover:scale-105"
                                            controls={false}
                                            muted
                                            autoPlay
                                            loop
                                        />
                                    ) : (
                                        <img
                                            src={`${process.env.REACT_APP_API_URL}${img.filepath}`}
                                            alt={img.filename}
                                            className="w-full h-48 object-cover transition-transform group-hover:scale-105"
                                        />
                                    )}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <button
                                            onClick={() => handleDelete(img.id)}
                                            className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full transform scale-0 group-hover:scale-100 transition-transform"
                                            title="Delete Media"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default UploadImages;
