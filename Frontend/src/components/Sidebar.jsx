import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const Sidebar = () => {
    const { user } = useSelector((state) => state.auth);

    return (
        <aside className="w-64 bg-gray-100 p-4 flex flex-col gap-2 border-r min-h-screen">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Menu
            </h2>

            {/* সাধারণ লিংক (সবাই দেখবে) */}
            <Link to="/dashboard" className="p-2 rounded hover:bg-gray-200 font-medium text-gray-700">
                Dashboard Home
            </Link>

            {/* Admin শুধুমাত্র এই লিংকগুলো দেখবে */}
            {user?.role === 'admin' && (
                <>
                    <Link to="/admin/manage-users" className="p-2 rounded hover:bg-gray-200 font-medium text-gray-700">
                        Manage Users
                    </Link>
                    <Link to="/admin/settings" className="p-2 rounded hover:bg-gray-200 font-medium text-gray-700">
                        System Settings
                    </Link>
                </>
            )}

            {/* User শুধুমাত্র এই লিংকগুলো দেখবে */}
            {user?.role === 'user' && (
                <>
                    <Link to="/user/profile" className="p-2 rounded hover:bg-gray-200 font-medium text-gray-700">
                        My Profile
                    </Link>
                    <Link to="/user/orders" className="p-2 rounded hover:bg-gray-200 font-medium text-gray-700">
                        My Orders
                    </Link>
                </>
            )}
        </aside>
    );
};
export default Sidebar;