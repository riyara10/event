import React from "react";

function Header() {
  return (
    <header className="bg-blue-900 border-b border-blue-800">
      <div className="px-6 py-6 flex items-center gap-3">
        <img src="https://cdn-icons-png.flaticon.com/512/4697/4697260.png" alt="Event Scheduler" className="w-8 h-8"/>
        <h1 className="text-xl font-semibold text-white"> Event Scheduler</h1>
      </div>
    </header>
  );
}

export default Header;
