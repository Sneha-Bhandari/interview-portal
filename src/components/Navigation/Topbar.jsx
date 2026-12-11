import {
  HiOutlineMenu,
  HiOutlineSearch,
} from "react-icons/hi";

import useGetData from "../../lib/GetData";

const Topbar = ({ onMenuClick }) => {

  const { data, loading, error } = useGetData("auth/me");

  const loggedInUser = data?.data || data?.user || data;

  return (
    <div className="h-full flex items-center justify-between px-4 md:px-6 bg-white">

      {/* Left Section */}
      <div className="flex items-center gap-4">

        <button
          onClick={onMenuClick}
          className="lg:hidden p-1 text-gray-600 hover:text-primary transition cursor-pointer"
        >
          <HiOutlineMenu size={24} />
        </button>

        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-bg border border-border px-3 py-2 rounded-lg">
          <HiOutlineSearch className="text-gray-400" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent text-sm outline-none w-48"
          />
        </div>

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">

        <div className="flex items-center gap-3">

          {/* Profile Image */}
          {loggedInUser?.profile?.imageUrl ? (
            <img
              src={loggedInUser.profile.imageUrl}
              alt="Profile"
              className="h-10 w-10 rounded-full object-cover"
            />
          ) : (
            <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold uppercase">
              {loggedInUser?.email?.charAt(0) || "U"}
            </div>
          )}

          {/* User Details */}
          <div className="hidden sm:block">

            <p className="text-sm font-semibold text-gray-800">
              {loading
                ? "Loading..."
                : loggedInUser?.email || "User"}
            </p>

            <p className="text-xs text-gray-500">
              {loggedInUser?.role || "Admin"}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Topbar;

