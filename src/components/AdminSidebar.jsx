import { Link } from "react-router-dom";
import { IoHomeOutline } from "react-icons/io5";
import { IoMdAddCircleOutline } from "react-icons/io";
import { RiTodoLine } from "react-icons/ri";

function AdminSidebar() {
  return (
    <aside className="w-64 h-[calc(100vh-64px)] bg-[#DDAED3] text-black fixed left-0 top-20">
      <nav className="px-4 py-6 space-y-3">
        <Link to="/admin-page">
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg font-bold text-lg hover:bg-[#c99fbe] transition">
            <IoHomeOutline /> Dashboard
          </button>
        </Link>

        <Link to="/add-event">
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg font-bold text-lg hover:bg-[#c99fbe] transition">
            <IoMdAddCircleOutline /> Add Event
          </button>
        </Link>

        <Link to="/admin/view-events">
          <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg font-bold text-lg hover:bg-[#c99fbe] transition">
            <RiTodoLine /> View Events
          </button>
        </Link>
      </nav>
    </aside>
  );
}

export default AdminSidebar;
