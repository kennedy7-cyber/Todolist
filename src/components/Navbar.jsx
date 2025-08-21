
import React from "react";

const Navbar = () => {
  return (
    <header className="w-screen flex items-center justify-between px-6 py-3 fixed top-0 bg-blue-500 shadow-md">
      {/* Left side navigation */}
      <nav className="text-white">
        <ul className="flex list-none space-x-6 font-medium">
          <li>
            <a
              href="/"
              className="hover:text-yellow-300 transition-colors duration-200"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="/"
              className="hover:text-yellow-300 transition-colors duration-200"
            >
              Inspiration
            </a>
          </li>
          <li>
            <a
              href="/"
              className="hover:text-yellow-300 transition-colors duration-200"
            >
              About
            </a>
          </li>
        </ul>
      </nav>

      {/* Right side actions */}
      <span className="flex space-x-4 text-white font-medium">
        <a
          href="/"
          className="hover:text-yellow-300 transition-colors duration-200"
        >
          Ken
        </a>
        <a
          href="/"
          className="bg-white text-blue-500 px-3 py-1 rounded-lg font-semibold hover:bg-yellow-300 hover:text-black transition duration-200"
        >
          Sign Out
        </a>
      </span>
    </header>
  );
};

export default Navbar;
