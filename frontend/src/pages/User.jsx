import React from 'react';
import { useNavigate } from 'react-router-dom';

function User() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Panel</h1>
      <div className="flex gap-4">
        <button
          onClick={() => navigate('/Create')}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Create User
        </button>
        <button
          onClick={() => navigate('/DeleteUser')}
          className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
        >
          Delete User
        </button>
      </div>
    </div>
  );
}

export default User;
