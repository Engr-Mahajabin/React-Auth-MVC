import React from 'react'
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../../features/auth/authSlice';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await dispatch(login(formData));

        if (result.payload) {
            if (result.payload.role === 'admin') navigate('/admin/dashboard');
            else navigate('/user/dashboard');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-80 flex flex-col gap-4">
                <h2 className="text-2xl font-bold text-center text-gray-800">Login</h2>
                <input
                    type="email"
                    placeholder="Email"
                    className="p-2 border border-gray-300 rounded"
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
                <input
                    type="password"
                    placeholder="Password"
                    className="p-2 border border-gray-300 rounded"
                    onChange={e => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                    type="submit"
                    className="p-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                >
                    Login
                </button>
            </form>
        </div>
    );
};
export default Login;