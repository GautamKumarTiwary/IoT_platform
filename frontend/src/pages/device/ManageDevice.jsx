import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ManageDevice() {
  const [devices, setDevices] = useState([]);
  const [editingDevice, setEditingDevice] = useState(null);
  const [selectedDeviceId, setSelectedDeviceId] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchDevices();
  }, []);
  const fetchDevices = async () => {
    try {
      const apiToken = localStorage.getItem("api_token"); // Use API token, not JWT

      if (!apiToken) {
        setError("Missing API token. Please generate one first.");
        setLoading(false);
        return;
      }

      const response = await axios.get(`http://localhost:8000/devices/list`, {
        params: { token: apiToken },
      });

      setDevices(response.data);
    } catch (error) {
      console.error("Error fetching devices with API token:", error);
      setError("Failed to fetch devices. Check if your API token is valid.");
    } finally {
      setLoading(false);
    }
  };

  const updateDevice = async (device) => {
  try {
    const token = localStorage.getItem("api_token");

    const payload = {
      name: device.name,
      description: device.description,
      latitude: parseFloat(device.latitude),
      longitude: parseFloat(device.longitude),
      location: device.location,
      data_generation_frequency: device.data_generation_frequency, // MUST be: "10s", "1m", etc
    };

    console.log("🚀 Sending payload:", payload);

    await axios.put(
      `http://localhost:8000/devices/update/${device.device_id}?token=${token}`,
      payload
    );

    setEditingDevice(null);
    fetchDevices();
  } catch (error) {
    console.error("Error updating device:", error.response?.data || error.message);
    alert("Update failed: " + (error.response?.data?.detail || error.message));
  }
};




  const deleteDevice = async (device_id) => {
    try {
      const token = localStorage.getItem("api_token");
      await axios.delete(`http://localhost:8000/devices/delete/${device_id}?token=${token}`);
      if (selectedDeviceId === device_id) {
        setSelectedDeviceId(null);
      }
      fetchDevices();
    } catch (error) {
      console.error("Error deleting device:", error);
    }
  };


  const deleteSelected = async () => {
    if (!selectedDeviceId) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:8000/api/devices/${selectedDeviceId}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      setSelectedDeviceId(null);
      fetchDevices();
    } catch (error) {
      console.error('Error deleting selected device:', error);
    }
  };

  const handleCheckboxChange = (device_id) => {
    setSelectedDeviceId((prevId) => (prevId === device_id ? null : device_id));
  };

  const buttonStyle = {
    padding: '6px 12px',
    margin: '2px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  };

  const editButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#4CAF50',
    color: 'white',
  };

  const deleteButtonStyle = {
    ...buttonStyle,
    backgroundColor: '#f44336',
    color: 'white',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    fontFamily: 'Arial, sans-serif',
    marginTop: '1rem',
  };

  const thTdStyle = {
    border: '1px solid #000',
    padding: '10px',
    textAlign: 'left',
  };

  const headerStyle = {
    backgroundColor: '#f2f2f2',
    fontWeight: 'bold',
  };

  const selectedRowStyle = {
    backgroundColor: '#e3f2fd',
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h2>IoT Device Management & Device List</h2>

      {selectedDeviceId && (
        <button onClick={deleteSelected} style={{ ...buttonStyle, backgroundColor: '#2196F3', color: 'white', marginBottom: '10px' }}>
          Delete Selected
        </button>
      )}

      {devices.length === 0 ? (
        <p>No devices found.</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={{ ...thTdStyle, ...headerStyle }}></th>
              {/* <th style={{ ...thTdStyle, ...headerStyle }}>Device ID</th> */}
              <th style={{ ...thTdStyle, ...headerStyle }}>Name</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Description</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Location</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Latitude</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Longitude</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Added By</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Data Type</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Data Unit</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Data Frequency</th>
              <th style={{ ...thTdStyle, ...headerStyle }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device) => (
              <tr
                key={device.device_id}
                style={selectedDeviceId === device.device_id ? selectedRowStyle : {}}
              >
                <td style={thTdStyle}>
                  <input
                    type="checkbox"
                    checked={selectedDeviceId === device.device_id}
                    onChange={() => handleCheckboxChange(device.device_id)}
                  />
                </td>
                {/* <td style={thTdStyle}>{device.device_id}</td> */}
                <td style={thTdStyle}>{device.name}</td>
                <td style={thTdStyle}>{device.description}</td>
                <td style={thTdStyle}>{device.location}</td>
                <td style={thTdStyle}>{device.latitude}</td>
                <td style={thTdStyle}>{device.longitude}</td>
                <td style={thTdStyle}>{device.added_by_user}</td> {/* ✅ Fixed field name */}
                <td style={thTdStyle}>{device.data_type}</td>
                <td style={thTdStyle}>{device.data_unit}</td>
                <td style={thTdStyle}>{device.data_generation_frequency}</td>
                <td style={thTdStyle}>
                  <button onClick={() => setEditingDevice(device)} style={editButtonStyle}>
                    Edit
                  </button>
                  <button onClick={() => deleteDevice(device.device_id)} style={deleteButtonStyle}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editingDevice && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
          alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div style={{
            background: 'white', padding: '2rem', borderRadius: '8px',
            minWidth: '300px', width: '50%'
          }}>
            <h2 className="text-3xl font-bold">Edit Device</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '150px' }}>Device Name:</label>
                <input
                  type="text"
                  name="name"
                  value={editingDevice.name}
                  onChange={(e) => setEditingDevice({ ...editingDevice, name: e.target.value })}
                  placeholder="Device Name"
                  style={{ padding: '8px', flex: 1 }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '150px' }}>Description:</label>
                <input
                  type="text"
                  name="description"
                  value={editingDevice.description}
                  onChange={(e) => setEditingDevice({ ...editingDevice, description: e.target.value })}
                  placeholder="Description"
                  style={{ padding: '8px', flex: 1 }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '150px' }}>Latitude:</label>
                <input
                  type="text"
                  name="latitude"
                  value={editingDevice.latitude}
                  onChange={(e) => setEditingDevice({ ...editingDevice, latitude: e.target.value })}
                  placeholder="Latitude"
                  style={{ padding: '8px', flex: 1 }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '150px' }}>Longitude:</label>
                <input
                  type="text"
                  name="longitude"
                  value={editingDevice.longitude}
                  onChange={(e) => setEditingDevice({ ...editingDevice, longitude: e.target.value })}
                  placeholder="Longitude"
                  style={{ padding: '8px', flex: 1 }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '150px' }}>Location:</label>
                <input
                  type="text"
                  name="location"
                  value={editingDevice.location}
                  onChange={(e) => setEditingDevice({ ...editingDevice, location: e.target.value })}
                  placeholder="Location"
                  style={{ padding: '8px', flex: 1 }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center' }}>
                <label style={{ width: '150px' }}>Data Frequency:</label>
                <select
                  name="data_generation_frequency"
                  value={editingDevice.data_generation_frequency}
                  onChange={(e) => setEditingDevice({ ...editingDevice, data_generation_frequency: e.target.value })}
                  style={{ padding: '8px', flex: 1 }}
                >
                  <option value="10s">10s</option>
                  <option value="20s">20s</option>
                  <option value="30s">30s</option>
                  <option value="1m">1m</option>
                  <option value="2m">2m</option>
                  <option value="5m">5m</option>
                  <option value="10m">10m</option>
                  <option value="1h">1h</option>
                </select>


              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <button onClick={() => updateDevice(editingDevice)} style={editButtonStyle}>
                Save
              </button>
              <button onClick={() => setEditingDevice(null)} style={{ ...deleteButtonStyle, marginLeft: '10px' }}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default ManageDevice;
