import React from "react";
import { IoIosLogIn } from "react-icons/io";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <header className="bg-blue-900 border-b border-blue-800">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4697/4697260.png"
            alt="Event Scheduler"
            className="w-8 h-8"
          />
          <h1 className="text-xl font-semibold text-white">
            Event Scheduler
          </h1>
        </div>

       <Link to="/login">
  <button className="flex items-center gap-2 bg-white text-blue-900 px-5 py-2 rounded-lg font-semibold hover:bg-blue-100 transition">
    Login
    <IoIosLogIn className="text-xl" />
  </button>
</Link>
      </div>
    </header>
  );
}

export default Navbar;
