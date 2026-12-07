
import React from "react";
import NavItems from "./NavItems";
import { HiOutlineLogout } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Sidebar = ({ closeSidebar }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("user");

    toast.success("Logged out successfully!");

    navigate("/login");
  };

  return (
    <div className="flex flex-col h-full w-full">
      {/* Brand Logo */}
      <div className="h-16 flex items-center px-4 border-b border-border">
        <h1 className="text-xl font-bold text-primary tracking-tight">
          Interview Booking
        </h1>
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto p-4 scroll">
        <NavItems closeSidebar={closeSidebar} />
      </div>

      {/* Logout Button */}
      <div className="p-4 border-t border-border">
        <button
          onClick={handleLogout}
          title="Logout"
          className="flex items-center gap-2 w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition"
        >
          <HiOutlineLogout size={19} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
