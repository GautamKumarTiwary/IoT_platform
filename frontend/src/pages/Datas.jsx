import React, { useState } from 'react';
import axios from 'axios';
import { saveAs } from 'file-saver';

export default function IoTDataPanel() {
  const [deviceId, setDeviceId] = useState('');
  const [measurement, setMeasurement] = useState('');
  const [value, setValue] = useState('');
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);

  const token = localStorage.getItem('token');

  const handlePostData = async () => {
    try {
      const apiToken = localStorage.getItem('api_token');
      const res = await axios.post(`http://localhost:8000/data/post?token=${apiToken}`, {
        device_id: deviceId,
        measurement,
        value: parseFloat(value)
      });
      alert(res.data.detail);
    } catch (err) {
      console.error(err);
      alert('Failed to insert data');
    }
  };

  const handleFetchData = async () => {
    try {
      const apiToken = localStorage.getItem("api_token");
      const res = await axios.get(`http://localhost:8000/data/get?token=${apiToken}&device_id=${deviceId}`);
      setColumns(res.data.columns);
      setData(res.data.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch data');
    }
  };

  const handleExportCSV = async () => {
    try {
      const apiToken = localStorage.getItem("api_token");
      const response = await axios.get(`http://localhost:8000/data/export-csv?token=${apiToken}&device_id=${deviceId}`, {
        responseType: 'blob',
      });
      saveAs(response.data, `${deviceId}_data.csv`);
    } catch (err) {
      console.error(err);
      alert('Failed to export CSV');
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">IoT Data Management</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          placeholder="Device ID"
          value={deviceId}
          onChange={(e) => setDeviceId(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Measurement"
          value={measurement}
          onChange={(e) => setMeasurement(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="number"
          placeholder="Value"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="border p-2 rounded"
        />
        
      </div>

      <div className="flex gap-4 mb-6">
        <button onClick={handlePostData} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Post Data
        </button>
        <button onClick={handleFetchData} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
          Fetch Data
        </button>
        <button onClick={handleExportCSV} className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
          Export CSV
        </button>
      </div>

      {data.length > 0 && (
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
      )}
    </div>
  );
}
