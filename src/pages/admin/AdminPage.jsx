import React from "react";
import Header from "../../components/Header";
import AdminSidebar from "../../components/AdminSidebar";

function AdminPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="bg-[#B88ABF] text-white py-2 px-4 mb-6 rounded">
        <marquee behavior="scroll" direction="left" className="font-semibold">
          Welcome Admin! Manage your events efficiently and stay updated.
        </marquee>
      </div>

      <div className="flex">
        <AdminSidebar />

        <main className="ml-64 p-6 w-full space-y-6">

          <div className="flex flex-col md:flex-row gap-0">

            <div className="md:w-1/2 flex justify-center items-start">
              <img
                src="https://media.istockphoto.com/id/1204714377/vector/to-do-list-organizer-design-template.jpg?s=612x612&w=0&k=20&c=cfhlWch7MPZdQ925EWEQMyilqRPCWgqryuzWfTDBW-M="
                alt="Project Illustration"
                className="w-full max-w-md h-auto rounded shadow"
              />
            </div>


            <div className="md:w-1/2  bg-[#EBD8E5] border border-gray-300 rounded-lg p-6 shadow space-y-4">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Event Scheduler 
              </h2>
              <p className="text-gray-500 text-justify">
                 The Event Scheduler App is designed to help admins manage events efficiently 
    while providing users with a clear and user-friendly interface to view daily schedules.
    Admins can easily create, edit, and delete events, ensuring that no two events overlap
    on the same date. This keeps the calendar organized and prevents scheduling conflicts.
                This  helps admins manage events efficiently. You can create, edit, and delete events while preventing overlapping time slots.
                Users can view daily events in a clean calendar or list interface. The dashboard provides quick stats and easy access to important actions.
              </p>

              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-gray-800"> Functionalities:</h3>
                <ul className="list-disc list-inside text-gray-500 space-y-1">
                  <li>Create new events with title, date, start and end time.</li>
                  <li>Edit or delete existing events.</li>
                  <li>View all events.</li>
                  <li>Quick access to dashboard statistics.</li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-3 mt-4">
          
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}

export default AdminPage;
