// import React from 'react';
// import { Outlet } from 'react-router-dom';
// import Navbar from './Navbar';
// import Sidebar from './Sidebar';

// const DashboardLayout = () => {
//     return (
//         // মেইন কন্টেইনারে flex-col ব্যবহার করুন
//         <div className="min-h-screen flex flex-col">

//             {/* ১. Sidebar উপরে থাকবে */}
//             <Sidebar />

//             <div className="flex flex-1">
//                 <main className="flex-1 p-8 bg-white">
//                     <Outlet />
//                 </main>
//             </div>

//             {/* ২. Navbar নিচে থাকবে */}
//             <Navbar />
//         </div>
//     );
// };
// export default DashboardLayout;


// src/components/DashboardLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar'; // আপনারNavbar কম্পোনেন্ট
import Sidebar from './Sidebar'; // আপনার Sidebar কম্পোনেন্ট

const DashboardLayout = () => {
    return (
        <div className="min-h-screen flex flex-col">
            {/* Navbar উপরে থাকবে */}
            <Navbar />

            <div className="flex flex-1">
                {/* Sidebar পাশে থাকবে */}
                <Sidebar />

                {/* মেইন কন্টেন্ট এরিয়া */}
                <main className="flex-1 p-8 bg-gray-50">
                    {/* এখানে ডাইনামিক Dashboard.jsx লোড হবে */}
                    <Outlet />
                </main>
            </div>
        </div>
    );
};
export default DashboardLayout;