import React, { useState } from "react";
import Header from "../../components/Header";
import AdminSidebar from "../../components/AdminSidebar";
import { addEventAPI } from "../../services/allAPIs";

function EventForm() {
  const [eventData, setEventData] = useState({
    title: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    createdBy: "",
  });

  const handleChange = (e) => {
    setEventData({ ...eventData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");

      const reqHeader = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };

      const res = await addEventAPI(eventData, reqHeader);

      if (res.message) {
        alert(res.message);
        setEventData({
          title: "",
          description: "",
          date: "",
          startTime: "",
          endTime: "",
          createdBy: "",
        });
      }
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add event");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <AdminSidebar />

        <main className="ml-64 p-6 w-full">
          <h1 className="text-3xl font-semibold mb-8 text-center text-gray-800">
            Add New Event
          </h1>

          <div className="bg-[#EBD8E5] max-w-2xl mx-auto p-8 space-y-6 border border-black/20 rounded-lg">
            <input
              type="text"
              name="title"
              value={eventData.title}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              placeholder="Event Title"
            />

            <textarea
              name="description"
              value={eventData.description}
              onChange={handleChange}
              rows={4}
              className="w-full px-3 py-2 border rounded"
              placeholder="Description"
            />

            <div className="grid grid-cols-3 gap-4">
              <input
                type="date"
                name="date"
                value={eventData.date}
                onChange={handleChange}
                className="border px-2 py-2 rounded"
              />
              <input
                type="time"
                name="startTime"
                value={eventData.startTime}
                onChange={handleChange}
                className="border px-2 py-2 rounded"
              />
              <input
                type="time"
                name="endTime"
                value={eventData.endTime}
                onChange={handleChange}
                className="border px-2 py-2 rounded"
              />
            </div>

            <input
              type="text"
              name="createdBy"
              value={eventData.createdBy}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
              placeholder="Created By"
            />

            <div className="text-center">
              <button
                onClick={handleSubmit}
                className="bg-purple-600 text-white px-6 py-2 rounded"
              >
                Add Event
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default EventForm;
