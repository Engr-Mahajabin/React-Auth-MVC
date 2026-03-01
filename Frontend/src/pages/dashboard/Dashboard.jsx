import React from 'react';
import { useSelector } from 'react-redux';
import { FaSearch } from 'react-icons/fa';

const Dashboard = () => {
    const { user } = useSelector((state) => state.auth);

    // ডামি ডাটা (ডাইনামিক করার পর এগুলো রিয়েল ডাটা দিয়ে রিপ্লেস হবে)
    const statsData = [
        { title: 'Earnings', value: '$ 1,753', color: 'text-blue-600' },
        { title: 'Download', value: '1,503,765', color: 'text-blue-600' },
        { title: 'Favorites', value: '257,135', color: 'text-blue-600' },
    ];

    return (
        <div className="flex flex-col gap-4">
            {/* Header */}
            <header className="bg-white p-4 rounded-2xl flex justify-between items-center shadow-sm border border-gray-100">
                <h1 className="text-2xl font-bold text-gray-800">
                    Welcome back, {user?.name || 'User'}!
                </h1>
                <div className="relative">
                    <input type="search" placeholder="Search..." className="bg-gray-100 rounded-full px-4 py-2 pl-10 w-64" />
                    <FaSearch className="absolute left-3 top-3 text-gray-400" size={16} />
                </div>
            </header>

            {/* Stats Cards */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {statsData.map(card => (
                    <div key={card.title} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                        <p className="text-gray-500 font-medium">{card.title}</p>
                        <p className={`text-3xl font-bold ${card.color}`}>{card.value}</p>
                        <div className="h-16 mt-4 bg-blue-50 rounded-lg"></div>
                    </div>
                ))}
            </section>

            {/* Graph & News */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-4 flex-1">
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-lg mb-4">Activity Overview</h3>
                    <div className="h-80 bg-gray-50 rounded-lg flex items-center justify-center text-gray-400">
                        Bar Chart Placeholder
                    </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-lg mb-4">System Notifications</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                            <p className="font-semibold">New user registered</p>
                            <p className="text-sm text-gray-600">5 minutes ago</p>
                        </div>
                        <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-yellow-500">
                            <p className="font-semibold">Server update</p>
                            <p className="text-sm text-gray-600">2 hours ago</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;