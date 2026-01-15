import React, { useState } from "react";
import Header from "../../components/Header";
import AdminSidebar from "../../components/AdminSidebar";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { CiCalendarDate } from "react-icons/ci";
import { MdOutlineAccessTime } from "react-icons/md";

function ViewEvent() {
  const [isEditOpen, setIsEditOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="flex">
        <AdminSidebar />

        <main className="ml-64 p-6 w-full">
          <h1 className="text-4xl font-extrabold text-black text-center mb-10">
            View Events
          </h1>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            
  
            <div className="bg-[#EBD8E5] border border-black p-6 relative min-h-[300px] flex flex-col justify-between">
              
        
              <div className="absolute top-3 right-3 flex gap-3">
                <FiEdit
                  className="text-blue-600 hover:text-blue-500 cursor-pointer text-2xl"
                  onClick={() => setIsEditOpen(true)}
                />
                <FiTrash2
                  className="text-red-600 hover:text-red-500 cursor-pointer text-2xl"
                />
              </div>

              <div className="space-y-3 mt-4">
                <h2 className="text-2xl font-bold text-black">
                  Team Meeting
                </h2>

                <p className="text-black text-lg">
                  Discuss project milestones and next steps.
                </p>

                <div className="flex items-center gap-2 text-black text-lg">
                  <CiCalendarDate />
                  <span>2026-01-20</span>
                </div>

                <div className="flex items-center gap-2 text-black text-lg">
                  <MdOutlineAccessTime />
                  <span>10:00 - 11:00</span>
                </div>
              </div>
            </div>

            <div className="bg-[#EBD8E5] border border-black p-6 relative min-h-[300px] flex flex-col justify-between">
              <div className="absolute top-3 right-3 flex gap-3">
                <FiEdit
                  className="text-blue-600 hover:text-blue-500 cursor-pointer text-2xl"
                  onClick={() => setIsEditOpen(true)}
                />
                <FiTrash2 className="text-red-600 cursor-pointer text-2xl" />
              </div>

              <div className="space-y-3 mt-4">
                <h2 className="text-2xl font-bold text-black">
                  Client Presentation
                </h2>

                <p className="text-black text-lg">
                  Prepare slides and demo for client review.
                </p>

                <div className="flex items-center gap-2 text-black text-lg">
                  <CiCalendarDate />
                  <span>2026-01-22</span>
                </div>

                <div className="flex items-center gap-2 text-black text-lg">
                  <MdOutlineAccessTime />
                  <span>14:00 - 15:30</span>
                </div>
              </div>
            </div>

            <div className="bg-[#EBD8E5] border border-black p-6 relative min-h-[300px] flex flex-col justify-between">
              <div className="absolute top-3 right-3 flex gap-3">
                <FiEdit
                  className="text-blue-600 hover:text-blue-500 cursor-pointer text-2xl"
                  onClick={() => setIsEditOpen(true)}
                />
                <FiTrash2 className="text-red-600 cursor-pointer text-2xl" />
              </div>

              <div className="space-y-3 mt-4">
                <h2 className="text-2xl font-bold text-black">
                  Project Review
                </h2>

                <p className="text-black text-lg">
                  Review project progress and finalize deliverables.
                </p>

                <div className="flex items-center gap-2 text-black text-lg">
                  <CiCalendarDate />
                  <span>2026-01-25</span>
                </div>

                <div className="flex items-center gap-2 text-black text-lg">
                  <MdOutlineAccessTime />
                  <span>09:00 - 10:30</span>
                </div>
              </div>
            </div>
          </div>

       
          {isEditOpen && (
            <div className="fixed inset-0 bg-black/50 flex justify-center items-start pt-20 z-50">
              <div className="bg-[#EBD8E5] border border-black rounded-lg p-10 w-full max-w-3xl shadow-lg">
                <h2 className="text-3xl font-bold text-black text-center mb-6">
                  Edit Event
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-black font-semibold mb-1">
                      Event Title
                    </label>
                    <input
                      type="text"
                      className="w-full border border-black px-4 py-3 text-lg rounded"
                    />
                  </div>

                  <div>
                    <label className="block text-black font-semibold mb-1">
                      Description
                    </label>
                    <textarea
                      rows={5}
                      className="w-full border border-black px-4 py-3 text-lg rounded resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="date"
                      className="border border-black px-4 py-3 text-lg rounded"
                    />
                    <input
                      type="time"
                      className="border border-black px-4 py-3 text-lg rounded"
                    />
                    <input
                      type="time"
                      className="border border-black px-4 py-3 text-lg rounded"
                    />
                  </div>

                  <div className="flex justify-end gap-4">
                    <button
                      onClick={() => setIsEditOpen(false)}
                      className="px-6 py-3 bg-gray-300 text-lg rounded"
                    >
                      Cancel
                    </button>
                    <button className="px-6 py-3 bg-blue-600 text-white text-lg rounded">
                      Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default ViewEvent;
