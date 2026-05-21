import React from "react";

const Navbar = ({user}) => {
 
  const name = user?.adminName || user?.employeeName
  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">
      
      {/* Logo */}
      <h1 className="text-2xl font-bold text-blue-400">
        Hello {name}
      </h1>

      {/* Menu */}
      <ul className="flex gap-8 text-lg">
        <li className="hover:text-blue-400 cursor-pointer transition">
          Home
        </li>
        <li className="hover:text-blue-400 cursor-pointer transition">
          About
        </li>
        <li className="hover:text-blue-400 cursor-pointer transition">
          Services
        </li>
        <li className="hover:text-blue-400 cursor-pointer transition">
          Contact
        </li>
      </ul>

      {/* Button */}
      <button className="bg-blue-500 hover:bg-blue-600 px-5 py-2 rounded-lg transition">
        Logout
      </button>

    </nav>
  );
};

export default Navbar;