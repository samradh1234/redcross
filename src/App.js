import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import { Analytics } from "@vercel/analytics/react"
import './index.css';

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Coordinators from "./components/Coordinators";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Branches from "./components/Branches";
import NoticePage from "./pages/NoticePage";
import NoticeToast from "./components/NoticeToast";
import NoticeSection from "./components/NoticeSection";

import AdminLayout from "./layouts/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import UploadImages from "./pages/admin/UploadImages";
import ManageNotices from "./pages/admin/ManageNotices";
import Login from "./pages/admin/Login";
import Register from "./pages/Register";
import UserLogin from "./pages/UserLogin";
import AdminBranches from "./pages/admin/Branches";
import GenerateCertificate from "./pages/admin/GenerateCertificate";
import AttendanceLog from "./pages/admin/AttendanceLog";

/*
- [x] Database: Update `users` table schema in `config/db.js` (add `phone`, `age`, `branch`)
- [x] Backend: Create `POST /api/auth/register` route in `authRoutes.js`
- [x] Backend: Verify `GET /api/admin/users` returns all relevant user fields
- [x] Frontend: Create public `Register.jsx` page and routing
- [x] Frontend: Create public `UserLogin.jsx` page and routing
- [x] Frontend: Add User Auth links to `Navbar.jsx`
- [x] Frontend: Update Admin `Dashboard.jsx` table UI to display the new columns (Phone, Age, Branch)
- [x] Branches Feature
- [x] Notice Board Feature (Backend + Frontend)
*/

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
};

const UserProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken') || localStorage.getItem('userToken');
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const MainWebsite = () => (
  <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
    <Navbar />
    <Home />
    <About />
    <Coordinators />
    <Branches />
    <Gallery />
    <NoticeSection />
    <Contact />
    <Footer />
  </div>
);

export default function App() {
  return (
    <Router>
      <NoticeToast />
      <Routes>
        {/* Public Website */}
        <Route path="/" element={<MainWebsite />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<UserLogin />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<Login />} />

        {/* Public Notice Page */}
        <Route path="/notices" element={<NoticePage />} />

        {/* Admin Protected Routes */}
        <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="gallery" element={<UploadImages />} />
          <Route path="notices" element={<ManageNotices />} />
          <Route path="branches" element={<AdminBranches />} />
          <Route path="certificate" element={<GenerateCertificate />} />
          <Route path="attendance" element={<AttendanceLog />} />
        </Route>
      </Routes>
    </Router>
  );
}
