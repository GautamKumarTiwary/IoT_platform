import React, { useEffect, useState } from 'react';
import axios from 'axios';

function DataList() {
  const [devices, setDevices] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDevices = async () => {
    try {
      const jwtToken = localStorage.getItem("token");
      const apiToken = localStorage.getItem("api_token");
      const tokenToUse = apiToken || jwtToken;

      if (!tokenToUse) {
        setError("No token found. Please log in or generate an API token.");
        setLoading(false);
        return;
      }

      const response = await axios.get("http://localhost:8000/devices/list", {
        headers: {
          Authorization: `Bearer ${tokenToUse}`
        }
      });

      setDevices(response.data);
    } catch (error) {
      console.error("Error fetching devices:", error);
      setError("Failed to fetch devices. Check if your token is valid.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDevices();
  }, []);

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

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h2 className="text-2xl font-bold mb-6">IoT Device Management & Device List</h2>

      {loading ? (
        <p>Loading devices...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : devices.length === 0 ? (
        <p>No devices found.</p>
      ) : (
        <table style={tableStyle}>
          <thead>
            <tr>
              {[
                "Name",
                "Description",
                "Location",
                "Latitude",
                "Longitude",
                "Added By",
                "Data Type",
                "Data Unit",
                "Data Frequency"
              ].map((header) => (
                <th key={header} style={{ ...thTdStyle, ...headerStyle }}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {devices.map((device, index) => (
              <tr key={index}>
                <td style={thTdStyle}>{device.name}</td>
                <td style={thTdStyle}>{device.description}</td>
                <td style={thTdStyle}>{device.location}</td>
                <td style={thTdStyle}>{device.latitude}</td>
                <td style={thTdStyle}>{device.longitude}</td>
                <td style={thTdStyle}>{device.added_by_user}</td>
                <td style={thTdStyle}>{device.data_type}</td>
                <td style={thTdStyle}>{device.data_unit}</td>
                <td style={thTdStyle}>{device.data_generation_frequency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default DataList;
