// src/pages/DeviceDataPage.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { saveAs } from 'file-saver';

export default function DeviceDataPage() {
  const { deviceId } = useParams();
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);
  const [loading, setLoading] = useState(true);

  const apiToken = localStorage.getItem('api_token');

  const fetchData = async () => {
    try {
      const res = await axios.get(`http://localhost:8000/data/get?token=${apiToken}&device_id=${deviceId}`);
      setColumns(res.data.columns);
      setData(res.data.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = async () => {
    try {
      const response = await axios.get(`http://localhost:8000/data/export-csv?token=${apiToken}&device_id=${deviceId}`, {
        responseType: 'blob',
      });
      saveAs(response.data, `${deviceId}_data.csv`);
    } catch (err) {
      console.error(err);
      alert('Failed to export CSV');
    }
  };

  useEffect(() => {
    if (!apiToken) {
      alert('API token missing. Please login and try again.');
      return;
    }
    fetchData();
  }, [deviceId]);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Data for Device: {deviceId}</h2>

      <button onClick={handleExportCSV} className="mb-4 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
        Export CSV
      </button>

      {loading ? (
        <p>Loading data...</p>
      ) : data.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white border border-gray-300">
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col.name} className="border p-2 text-sm bg-gray-200">{col.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, idx) => (
                <tr key={idx} className="text-center text-sm hover:bg-gray-100">
                  {row.map((cell, i) => (
                    <td key={i} className="border p-2">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No data found for this device.</p>
      )}
    </div>
  );
}
