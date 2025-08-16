import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const QueryDevice = () => {
  const [devices, setDevices] = useState([]);
  const [nameFilter, setNameFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [latitudeFilter, setLatitudeFilter] = useState('');
  const [longitudeFilter, setLongitudeFilter] = useState('');
  const [addedByUserFilter, setAddedByUserFilter] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);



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




  const handleFilter = async () => {
    try {
      const apiToken = localStorage.getItem('api_token'); // consistent with listDevices

      if (!apiToken) {
        alert("API token missing. Please generate one.");
        return;
      }

      const params = new URLSearchParams();
      params.append('token', apiToken); // Add token here

      if (nameFilter) params.append('name', nameFilter);
      if (locationFilter) params.append('location', locationFilter);
      if (latitudeFilter) params.append('latitude', parseFloat(latitudeFilter));
      if (longitudeFilter) params.append('longitude', parseFloat(longitudeFilter));
      if (addedByUserFilter) params.append('added_by', parseInt(addedByUserFilter));

      const url = `http://localhost:8000/devices/search?${params.toString()}`;

      const response = await axios.get(url);
      setDevices(response.data);
    } catch (error) {
      console.error('Error applying filter:', error);
      setError("Failed to apply filter.");
    }
  };



  const resetFilter = () => {
    setNameFilter('');
    setLocationFilter('');
    setLatitudeFilter('');
    setLongitudeFilter('');
    setAddedByUserFilter('');
    fetchDevices();
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert("Unauthorized. Please login first.");
      window.location.href = '/login'; // or your login path
    } else {
      fetchDevices();
    }
  }, []);
  const apiToken = localStorage.getItem("api_token");

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">IoT Device List</h2>

      {/* Filter Section */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Filter by Name"
          className="border p-2 rounded w-full sm:w-1/5"
          value={nameFilter}
          onChange={(e) => setNameFilter(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          className="border p-2 rounded w-full sm:w-1/5"
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
        />
        <input
          type="text"
          placeholder="Latitude"
          className="border p-2 rounded w-full sm:w-1/5"
          value={latitudeFilter}
          onChange={(e) => setLatitudeFilter(e.target.value)}
        />
        <input
          type="text"
          placeholder="Longitude"
          className="border p-2 rounded w-full sm:w-1/5"
          value={longitudeFilter}
          onChange={(e) => setLongitudeFilter(e.target.value)}
        />
        <input
          type="text"
          placeholder="Added By User"
          className="border p-2 rounded w-full sm:w-1/5"
          value={addedByUserFilter}
          onChange={(e) => setAddedByUserFilter(e.target.value)}
        />
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            onClick={handleFilter}
          >
            Apply
          </button>
          <button
            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded"
            onClick={resetFilter}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Device Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full table-auto border border-gray-300">
          <thead>
            <tr className="bg-gray-200 text-sm">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Location</th>
              <th className="p-2 border">Latitude</th>
              <th className="p-2 border">Longitude</th>
              <th className="p-2 border">Added By</th>
              <th className="p-2 border">Data Type</th>
              <th className="p-2 border">Data Unit</th>
              <th className="p-2 border">Data Frequency</th>
            </tr>
          </thead>
          <tbody>
            {devices.map((device, index) => (

              <tr key={index} className="text-center text-sm hover:bg-gray-100">
                <td className="p-2 border text-blue-600 underline hover:text-blue-800">
                  <Link to={`/device-data/${device.device_id}`} className="text-blue-600 hover:underline">
                    {device.name}
                  </Link>

                </td>
                <td className="p-2 border">{device.description}</td>
                <td className="p-2 border">{device.location}</td>
                <td className="p-2 border">{device.latitude}</td>
                <td className="p-2 border">{device.longitude}</td>
                <td className="p-2 border">{device.added_by_user}</td>
                <td className="p-2 border">{device.data_type}</td>
                <td className="p-2 border">{device.data_unit}</td>
                <td className="p-2 border">{device.data_generation_frequency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default QueryDevice;
