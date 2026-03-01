import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'user' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert('Registered Successfully!');
            navigate('/login');
        } catch (error) {
            alert(error.response.data.message);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md w-80 flex flex-col gap-4">
                <h2 className="text-2xl font-bold text-center text-gray-800">Register</h2>
                <input
                    type="text"
                    placeholder="Name"
                    className="p-2 border border-gray-300 rounded"
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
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
                <select
                    className="p-2 border border-gray-300 rounded"
                    onChange={e => setFormData({ ...formData, role: e.target.value })}
                >
                    {/* <option value="user">User</option>
                    <option value="admin">Admin</option> */}
                </select>
                <button
                    type="submit"
                    className="p-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                >
                    Register
                </button>
            </form>
        </div>
    );
};
export default Register;