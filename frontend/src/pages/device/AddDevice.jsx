import React, { useState } from 'react';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';

function AddDevice() {
  const [newDevice, setNewDevice] = useState({
    device_id: uuidv4(),
    name: '',
    description: '',
    location: '',
    latitude: '',
    longitude: '',
    data_type: '',
    data_unit: '',
    data_generation_frequency: '1m', // default valid value
    added_time: new Date().toISOString(), // ✅ ISO format
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewDevice({ ...newDevice, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const apiToken = localStorage.getItem('api_token'); // ✅ not JWT
      await axios.post(
        `http://localhost:8000/devices/add?token=${apiToken}`,
        newDevice
      );

      alert('Device added successfully!');
      setNewDevice({
        device_id: uuidv4(),
        name: '',
        description: '',
        location: '',
        latitude: '',
        longitude: '',
        data_type: '',
        data_unit: '',
        data_generation_frequency: '1m',
        added_time: new Date().toISOString()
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
        <div className="flex flex-col">
          <label className="mb-1 font-medium">Device ID (Auto-generated)</label>
          <input
            type="text"
            value={newDevice.device_id}
            disabled
            className="border p-2 rounded bg-gray-100 text-gray-700"
          />
        </div>

        {[
          { label: "Device Name", name: "name", type: "text" },
          { label: "Description", name: "description", type: "text" },
          { label: "Location", name: "location", type: "text" },
          { label: "Latitude", name: "latitude", type: "number" },
          { label: "Longitude", name: "longitude", type: "number" },
          { label: "Data Type", name: "data_type", type: "text" },
          { label: "Data Unit", name: "data_unit", type: "text" }
        ].map(({ label, name, type }) => (
          <div key={name} className="flex flex-col">
            <label className="mb-1 font-medium">{label}</label>
            <input
              name={name}
              type={type}
              value={newDevice[name]}
              onChange={handleChange}
              className="border p-2 rounded"
              required
            />
          </div>
        ))}

        <div className="flex flex-col">
          <label className="mb-1 font-medium">Data Frequency</label>
          <select
            name="data_generation_frequency"
            value={newDevice.data_generation_frequency}
            onChange={handleChange}
            className="border p-2 rounded"
            required
          >
            <option value="10s">10 Seconds</option>
            <option value="20s">20 Seconds</option>
            <option value="30s">30 Seconds</option>
            <option value="1m">1 Minute</option>
            <option value="2m">2 Minutes</option>
            <option value="5m">5 Minutes</option>
            <option value="10m">10 Minutes</option>
            <option value="1h">1 Hour</option>
          </select>
        </div>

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
