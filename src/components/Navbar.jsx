import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const onLogout = () => {
    // Clear jwt_token cookie
    document.cookie =
      "jwt_token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    // Navigate to login
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between bg-white py-2 px-4 shadow">
      {/* Brand */}
      <Link
        to="/"
        aria-label="Go to dashboard home"
        className="text-blue-500 text-xl font-bold md:text-2xl"
      >
        Go Business
      </Link>


      {/* Buttons */}
      <div className="flex items-center gap-3">
        <button className="rounded-lg text-sm px-1 py-2 bg-blue-500 text-white md:px-3 md:py-2 font-semibold">
          Try for free
        </button>
        <button
          onClick={onLogout}
          className="text-red-500 text-sm px-1 py-2 rounded-lg border border-red-500 font-semibold md:px-3 md:py-2"
        >
          Log out
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
