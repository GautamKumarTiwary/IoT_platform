import React, { useState } from 'react';
import axios from 'axios';

function DeleteUser() {
    const [email, setEmail] = useState('');

    const handleDelete = async () => {
        const apiToken = localStorage.getItem('api_token');
        try {
            const res = await axios.delete(`http://localhost:8000/user/admin/delete-user/${encodeURIComponent(email)}`, {
                params: { token: apiToken },  // ✅ token should be passed as 'token'
            });
            alert('User deleted successfully!');
        } catch (error) {
            alert(error.response?.data?.detail || 'Error deleting user');
        }
    };



    return (
        <div className="p-6 max-w-lg mx-auto">
            <h2 className="text-xl font-semibold mb-4">Delete User</h2>
            <input
                type="email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email to Delete"
            />

            <button className="bg-red-600 text-white px-4 py-2 mt-4" onClick={handleDelete}>
                Delete
            </button>
        </div>
    );
}

export default DeleteUser;
