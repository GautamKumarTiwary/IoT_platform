import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import AddDevice from './pages/device/AddDevice';
import ManageDevice from './pages/device/ManageDevice';
import QueryDevice from './pages/device/QueryDevice';
import DataList from './pages/DataList';
import Profile from './pages/Profile';
import User from './pages/User';
import Datas from './pages/Datas';
import { Menu } from 'lucide-react';
import DeleteUser from './pages/DeleteUser';
import DeviceDataPage from './pages/DeviceDataPage';



const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden relative">
      {/* Mobile topbar */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-white border-b z-40 flex items-center justify-between px-4 py-3 shadow-sm">
        <button onClick={() => setSidebarOpen(!sidebarOpen)}>
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold text-blue-600">IoT Panel</h1>
      </div>

      {/* Sidebar */}
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <main className="flex-1 flex flex-col pt-16 md:pt-0 md:ml-0 overflow-y-auto">
        {/* 💡 UPDATED: Added max-width and centering */}
        <div className="w-full max-w-screen-2xl mx-auto px-4 md:px-6 lg:px-8 py-4">
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/add-device" element={<AddDevice />} />
            <Route path="/manage-device" element={<ManageDevice />} />
            <Route path="/query-device" element={<QueryDevice />} />
            <Route path="/data-list" element={<DataList />} />
            <Route path="/data" element={<Datas />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/user" element={<User />} />
            <Route path="/device-data/:deviceId" element={<DeviceDataPage />} />
            <Route path="/DeleteUser" element={<DeleteUser />} />
          </Routes>
        </div>
      </main>
    </div>
  );
};

export default AppLayout;
