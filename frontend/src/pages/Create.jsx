import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { HiArrowLeft } from 'react-icons/hi'; // ← Import icon

const Create = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    contact: '',
    organisation: '',
    password: '',
    user_type: 'data_consumer'
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleBack = () => {
    navigate(-1); // Go back to previous page
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { name, email, contact, organisation, password, user_type } = form;

    if (!name || !email || !contact || !organisation || !password || !user_type) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8000/user/register', {
        name,
        email,
        contact_number: contact,
        organisation,
        password,
        user_type
      });
      toast.success('Account created successfully!');
      navigate('/Home');
    } catch (err) {
      if (err.response) {
        toast.error(err.response.data.detail || 'Registration failed');
      } else {
        toast.error('Server error');
      }
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      
      {/* ← Back Button */}
      <div className="flex items-center mb-4 cursor-pointer text-blue-600 hover:text-blue-800" onClick={handleBack}>
        <HiArrowLeft className="text-xl mr-1 " />
        <span>Back</span>
      </div>

      <h2 className="text-2xl font-bold mb-4">Create Account</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input
            type="text"
            name="name"
            className="w-full border p-2 rounded"
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            className="w-full border p-2 rounded"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Contact Number</label>
          <input
            type="tel"
            name="contact"
            className="w-full border p-2 rounded"
            value={form.contact}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Organisation</label>
          <input
            type="text"
            name="organisation"
            className="w-full border p-2 rounded"
            value={form.organisation}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">Password</label>
          <input
            type="password"
            name="password"
            className="w-full border p-2 rounded"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block text-sm font-medium">User Type</label>
          <select
            name="user_type"
            className="w-full border p-2 rounded"
            value={form.user_type}
            onChange={handleChange}
          >
            <option value="admin">Admin</option>
            <option value="data_owner">Data Owner</option>
            <option value="data_consumer">Data Consumer</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>

      <p className="text-sm mt-4 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 underline hover:text-blue-800">
          Login
        </Link>
      </p>
    </div>
  );
};

export default Create;
