// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Register from './pages/auth/Register';
import Login from './pages/auth/Login';
import DashboardLayout from './components/DashboardLayout';
import PrivateRoute from './pages/routes/PrivateRoute';
import Dashboard from './pages/dashboard/Dashboard';
// import Unauthorized from './pages/Unauthorized'; // 🛠️ নতুন পেজ যোগ করা হয়েছে
// import AdminDashboard from './pages/admin/AdminDashboard'; // 🛠️ ডামি পেজ
// import UserDashboard from './pages/user/UserDashboard'; // 🛠️ ডামি পেজ

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ১. মেইন রুটে ঢুকলে লগইন পেজে রিডিরেক্ট করবে */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* ২. পাবলিক রুট */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/unauthorized" element={<Unauthorized />} /> */}

        {/* ৩. Protected Routes (সুরক্ষিত রুট) - Layout এর ভেতরে */}
        <Route element={<DashboardLayout />}>

          {/* Admin শুধুমাত্র এই রুটটি দেখতে পাবে */}
          <Route element={<PrivateRoute allowedRoles={['admin']} />}>
            <Route path="/admin/dashboard" element={<Dashboard />} />
          </Route>

          {/* Admin এবং User উভয়েই এই রুটটি দেখতে পাবে */}
          <Route element={<PrivateRoute allowedRoles={['user', 'admin']} />}>
            <Route path="/user/dashboard" element={<Dashboard />} />
          </Route>
        </Route>

        {/* ৪. ৪0৪ পেজ (যদি কোনো রুট না মিলে) */}
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;