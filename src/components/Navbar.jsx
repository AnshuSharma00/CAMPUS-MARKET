import React from "react";
import { Link } from "react-router-dom";
import ThemeToggle from "../theme/ThemeToggle";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar flex justify-between items-center px-6 py-3 bg-white/70 dark:bg-gray-900/80 backdrop-blur-md shadow-md sticky top-0 z-50 transition-all duration-500">
      
      {/* 🌈 Enhanced Animated Logo */}
      <div className="flex items-center gap-2 cursor-pointer select-none logo-enhanced">
        <span className="text-3xl animate-bounce">🏫</span>
        <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-pink-500 hover:to-yellow-500 transition-all duration-700 text-xl sm:text-2xl md:text-3xl drop-shadow-lg">
          Campus Marketplace
        </span>
      </div>

      {/* 🔗 Navigation Links */}
      <ul className="navbar-links flex space-x-6 text-gray-800 dark:text-gray-200 font-medium">
        <li>
          <Link
            to="/"
            className="hover:text-blue-500 transition-colors duration-300"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/search"
            className="hover:text-blue-500 transition-colors duration-300"
          >
            Search
          </Link>
        </li>
        <li>
          <Link
            to="/post"
            className="hover:text-blue-500 transition-colors duration-300"
          >
            Post Item
          </Link>
        </li>
      </ul>

      {/* 🌓 Global Theme Toggle */}
      <div className="ml-4">
        <ThemeToggle />
      </div>
    </nav>
  );
}

export default Navbar;
