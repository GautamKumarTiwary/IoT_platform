import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Home,
  Database,
  Plus,
  Filter,
  Settings,
  MonitorSmartphone,
  PanelRight,
  ChevronDown,
  LogOut,
  CircleUser,
  LogIn,
  SquareUser,
} from "lucide-react";

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const [showDeviceMenu, setShowDeviceMenu] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
    setSidebarOpen(false);
  };

  const navigateAndClose = (path) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <aside
      className={`fixed z-50 top-0 left-0 h-full w-72 border-r shadow-md overflow-hidden
        transform transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:static`}
    >
      {/* Background Video */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        src="/img/v2.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay for contrast */}
      <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-60 z-10" />

      {/* Sidebar Content */}
      <div className="relative z-20 p-5 flex flex-col justify-between h-full text-white">
        {/* Top Branding */}
        <div className="flex flex-col gap-6">
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <PanelRight className="w-6 h-6 text-purple-400" />
            IoT Platform
          </h1>

          <Link
            to="/home"
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg ${
              isActive("/home") ? "bg-blue-600 text-white" : "hover:bg-blue-500 hover:bg-opacity-30"
            }`}
          >
            <Home className="w-5 h-5" /> Home
          </Link>

          {/* Collapsible Device Menu */}
          <div>
            <button
              onClick={() => setShowDeviceMenu(!showDeviceMenu)}
              className="flex justify-between items-center w-full px-4 py-2 rounded-lg hover:bg-blue-500 hover:bg-opacity-30"
            >
              <span className="flex items-center gap-3">
                <MonitorSmartphone className="w-5 h-5" />
                Device
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  showDeviceMenu ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`ml-5 mt-2 flex flex-col gap-2 border-l border-gray-300 pl-4 transition-all duration-300 overflow-hidden ${
                showDeviceMenu ? "max-h-auto" : "max-h-0"
              }`}
            >
              <Link
                to="/add-device"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${
                  isActive("/add-device")
                    ? "bg-blue-500 text-white"
                    : "hover:bg-blue-500 hover:bg-opacity-30"
                }`}
              >
                <Plus className="w-4 h-4" /> Add Device
              </Link>
              <Link
                to="/query-device"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${
                  isActive("/query-device")
                    ? "bg-blue-500 text-white"
                    : "hover:bg-blue-500 hover:bg-opacity-30"
                }`}
              >
                <Filter className="w-4 h-4" /> Query Device
              </Link>
              <Link
                to="/manage-device"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${
                  isActive("/manage-device")
                    ? "bg-blue-500 text-white"
                    : "hover:bg-blue-500 hover:bg-opacity-30"
                }`}
              >
                <Settings className="w-4 h-4" /> Manage Device
              </Link>
              <Link
                to="/data-list"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg ${
                  isActive("/data-list")
                    ? "bg-blue-600 text-white"
                    : "hover:bg-blue-500 hover:bg-opacity-30"
                }`}
              >
                <Database className="w-5 h-5" /> Device List
              </Link>
            </div>
          </div>

          <Link
            to="/data"
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg ${
              isActive("/data") ? "bg-blue-600 text-white" : "hover:bg-blue-500 hover:bg-opacity-30"
            }`}
          >
            <CircleUser className="w-5 h-5" /> Data
          </Link>

          <Link
            to="/user"
            onClick={() => setSidebarOpen(false)}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg ${
              isActive("/user") ? "bg-blue-600 text-white" : "hover:bg-blue-500 hover:bg-opacity-30"
            }`}
          >
            <CircleUser className="w-5 h-5" /> User
          </Link>
        </div>

        {/* Auth Section */}
        <div className="pt-4 border-t border-gray-400">
          {isLoggedIn ? (
            location.pathname === "/profile" ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-2 w-full text-left text-red-300 hover:bg-red-600 hover:bg-opacity-30 rounded-lg"
              >
                <LogOut className="w-5 h-5" /> Logout
              </button>
            ) : (
              <button
                onClick={() => navigateAndClose("/profile")}
                className="flex items-center gap-3 px-4 py-2 w-full text-left text-white-700 hover:bg-blue-600 hover:bg-opacity-30 rounded-lg"
              >
                <SquareUser className="w-5 h-5" /> Profile
              </button>
            )
          ) : (
            <Link
              to="/login"
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg ${
                isActive("/login")
                  ? "bg-blue-600 text-white"
                  : "hover:bg-blue-500 hover:bg-opacity-30"
              }`}
            >
              <LogIn className="w-5 h-5" /> Login
            </Link>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
