import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ManageDevice = () => {
  const [devices, setDevices] = useState([]);
  const [editingDevice, setEditingDevice] = useState(null);
  const [newDevice, setNewDevice] = useState({
    device_id: '',
    name: '',
    description: '',
    location: '',
    latitude: '',
    longitude: '',
    added_by_user: '',
    data_type: '',
    data_unit: '',
    data_frequency: '',
  });

  const fetchDevices = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/devices');
      setDevices(response.data);
    } catch (error) {
      console.error('Error fetching devices:', error);
    }
  };

  useEffect(() => {
    fetchDevices();
  }, []);

  const handleChange = (e) => {
    setNewDevice({ ...newDevice, [e.target.name]: e.target.value });
  };

  const updateDevice = async () => {
    try {
      if (editingDevice) {
        await axios.delete(`http://localhost:5000/api/devices/${editingDevice.device_id}`);
      }
      await axios.post('http://localhost:5000/api/devices', newDevice);
      setEditingDevice(null);
      setNewDevice({
        device_id: '',
        name: '',
        description: '',
        location: '',
        latitude: '',
        longitude: '',
        added_by_user: '',
        data_type: '',
        data_unit: '',
        data_frequency: '',
      });
      fetchDevices();
    } catch (error) {
      console.error('Error updating device:', error);
    }
  };

  const deleteDevice = async (device_id) => {
    try {
await axios.delete(`http://localhost:5000/api/devices/${device.device_id}`);
      fetchDevices();
    } catch (error) {
      console.error('Error deleting device:', error);
    }
  };

  const startEditing = (device) => {
    setEditingDevice(device);
    setNewDevice(device);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Device Manager</h1>

      <h2>{editingDevice ? 'Edit Device' : 'Add New Device'}</h2>
      {Object.entries(newDevice).map(([key, value]) => (
        <input
          key={key}
          type="text"
          name={key}
          placeholder={key.replace(/_/g, ' ')}
          value={value}
          onChange={handleChange}
          style={{ display: 'block', margin: '5px 0' }}
        />
      ))}
      <button onClick={updateDevice}>
        {editingDevice ? 'Update Device' : 'Add Device'}
      </button>

      <h2>Devices List</h2>
      <ul>
        {devices.map((device) => (
          <li key={device.device_id} style={{ marginBottom: '12px' }}>
            <strong>{device.name}</strong> — {device.data_type} @ {device.location}
            <br />
            <button onClick={() => startEditing(device)}>Edit</button>
            <button
              onClick={() => deleteDevice(device.device_id)}
              style={{
                marginLeft: '8px',
                cursor: 'pointer',
                backgroundColor: 'red',
                color: 'white',
                padding: '4px 8px',
                border: 'none',
                borderRadius: '4px',
              }}
              onMouseOver={(e) => (e.target.style.opacity = 0.8)}
              onMouseOut={(e) => (e.target.style.opacity = 1)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManageDevice;
