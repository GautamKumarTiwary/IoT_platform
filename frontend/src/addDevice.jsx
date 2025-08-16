import React, { useState } from 'react';
import axios from 'axios';

function AddDevice() {
  const [newDevice, setNewDevice] = useState({
    name: '',
    description: '',
    location: '',
    latitude: '',
    longitude: '',
    added_by_user: '',
    data_type: '',
    data_unit: '',
    data_frequency: ''
  });

  const handleChange = (e) => {
    setNewDevice({ ...newDevice, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/devices', newDevice);
      alert('Device added successfully!');
      setNewDevice({
        name: '', description: '', location: '',
        latitude: '', longitude: '', added_by_user: '',
        data_type: '', data_unit: '', data_frequency: ''
      });
    } catch (err) {
      console.error('Error adding device:', err);
      alert('Failed to add device');
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Add New Device</h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {[
          { label: "Device Name", name: "name", type: "text" },
          { label: "Description", name: "description", type: "text" },
          { label: "Location", name: "location", type: "text" },
          { label: "Latitude", name: "latitude", type: "number" },
          { label: "Longitude", name: "longitude", type: "number" },
          { label: "Added By User", name: "added_by_user", type: "text" },
          { label: "Data Type", name: "data_type", type: "text" },
          { label: "Data Unit", name: "data_unit", type: "text" },
          { label: "Data Frequency", name: "data_frequency", type: "text" }
        ].map(({ label, name, type }) => (
          <div key={name} className="flex flex-col">
            <label className="mb-1 font-medium" htmlFor={name}>{label}</label>
            <input
              id={name}
              name={name}
              type={type}
              value={newDevice[name]}
              onChange={handleChange}
              className="border p-2 rounded"
              placeholder={label}
            />
          </div>
        ))}
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default AddDevice;
