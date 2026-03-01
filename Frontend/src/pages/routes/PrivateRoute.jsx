// src/pages/routes/PrivateRoute.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const PrivateRoute = ({ allowedRoles }) => {
    // Redux store থেকে user ডেটা আনা হচ্ছে
    const { user } = useSelector((state) => state.auth);
    const location = useLocation();

    // ১. যদি ইউজার লগইন না থাকে, তবে লগইন পেজে পাঠান
    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // ২. যদি ইউজার থাকে এবং তার রোল allowedRoles এ থাকে
    if (user && allowedRoles.includes(user.role)) {
        return <Outlet />; // অ্যাক্সেস দিন
    }

    // ৩. যদি ইউজার লগইন থাকে কিন্তু তার রোল সঠিক না হয় (Authorized না)
    return <Navigate to="/unauthorized" replace />;
};

export default PrivateRoute;