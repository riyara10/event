import React from "react";
import { CiCalendarDate } from "react-icons/ci";
import { MdOutlineAccessTime } from "react-icons/md";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import Navbar from "../../components/Navbar";

function UserPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

 
      <section className="relative w-full h-[420px]">
        <img
          src="https://images.unsplash.com/photo-1503428593586-e225b39bddfe"
          className="w-full h-full object-cover"
          alt="Hero"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center px-6 max-w-3xl">
            <h1 className="text-5xl font-extrabold text-white mb-4">
              Discover & Manage Events Seamlessly
            </h1>
            <p className="text-lg text-gray-200">
              A professional platform to explore scheduled events with clarity and precision.
            </p>
          </div>
        </div>
      </section>

 
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-4xl font-bold text-center text-black mb-14">
          Upcoming Events
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          

          <div className="bg-white border-l-4 border-[#0B1120] rounded-xl shadow-sm hover:shadow-lg transition p-6">
            <h3 className="text-2xl font-semibold text-black mb-2">
              Team Meeting
            </h3>
            <p className="text-gray-600 mb-4">
              Strategic discussion on project milestones and execution plans.
            </p>
            <div className="flex items-center gap-2 text-gray-700 mb-2">
              <CiCalendarDate className="text-xl" />
              <span>20 Jan 2026</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <MdOutlineAccessTime className="text-xl" />
              <span>10:00 – 11:00</span>
            </div>
          </div>

    
          <div className="bg-white border-l-4 border-[#0B1120] rounded-xl shadow-sm hover:shadow-lg transition p-6">
            <h3 className="text-2xl font-semibold text-black mb-2">
              Client Presentation
            </h3>
            <p className="text-gray-600 mb-4">
              Product walkthrough and feedback session with stakeholders.
            </p>
            <div className="flex items-center gap-2 text-gray-700 mb-2">
              <CiCalendarDate className="text-xl" />
              <span>22 Jan 2026</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <MdOutlineAccessTime className="text-xl" />
              <span>14:00 – 15:30</span>
            </div>
          </div>

  
          <div className="bg-white border-l-4 border-[#0B1120] rounded-xl shadow-sm hover:shadow-lg transition p-6">
            <h3 className="text-2xl font-semibold text-black mb-2">
              Project Review
            </h3>
            <p className="text-gray-600 mb-4">
              Performance review and next-phase planning discussion.
            </p>
            <div className="flex items-center gap-2 text-gray-700 mb-2">
              <CiCalendarDate className="text-xl" />
              <span>25 Jan 2026</span>
            </div>
            <div className="flex items-center gap-2 text-gray-700">
              <MdOutlineAccessTime className="text-xl" />
              <span>09:00 – 10:30</span>
            </div>
          </div>

        </div>
      </section>


      <section className="bg-[#EBD8E5] py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-[#0B1120] mb-6">
              About Us
            </h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Event Scheduler is designed to help individuals and organizations
              plan, track, and manage events without conflicts.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Our platform focuses on simplicity, clarity, and productivity —
              ensuring every event stays on time and well organized.
            </p>
          </div>

          <div>
            <img
              src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70"
              alt="About"
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

  
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <div>
            <img
              src="https://images.unsplash.com/photo-1521791055366-0d553872125f"
              alt="Contact"
              className="rounded-xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold text-[#0B1120] mb-6">
              Contact Us
            </h2>
            <p className="text-gray-700 mb-4">
              Have questions or need support? We’re here to help you
              manage your events better.
            </p>
            <p className="text-gray-700 mb-2">
              📧 Email: support@eventscheduler.com
            </p>
            <p className="text-gray-700 mb-6">
              📞 Phone: +91 98765 43210
            </p>

            <div className="flex gap-4 text-[#0B1120] text-xl">
              <FaFacebookF />
              <FaTwitter />
              <FaLinkedinIn />
              <FaInstagram />
            </div>
          </div>

        </div>
      </section>

    <footer className="bg-[#0B1120] text-gray-300">
  <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">


    <div>
      <h3 className="text-xl font-bold text-white mb-4">
        Event Scheduler
      </h3>
      <p className="text-sm leading-relaxed">
        A modern event management platform designed to help teams and
        professionals schedule, track, and manage events effortlessly.
      </p>
    </div>

 
    <div>
      <h4 className="text-lg font-semibold text-white mb-4">
        Quick Links
      </h4>
      <ul className="space-y-2 text-sm">
        <li className="hover:text-white cursor-pointer">Home</li>
        <li className="hover:text-white cursor-pointer">Upcoming Events</li>
        <li className="hover:text-white cursor-pointer">About Us</li>
        <li className="hover:text-white cursor-pointer">Contact Us</li>
      </ul>
    </div>


    <div>
      <h4 className="text-lg font-semibold text-white mb-4">
        Support
      </h4>
      <ul className="space-y-2 text-sm">
        <li className="hover:text-white cursor-pointer">Help Center</li>
        <li className="hover:text-white cursor-pointer">Privacy Policy</li>
        <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
        <li className="hover:text-white cursor-pointer">FAQs</li>
      </ul>
    </div>


    <div>
      <h4 className="text-lg font-semibold text-white mb-4">
        Contact
      </h4>
      <p className="text-sm mb-2">📧 support@eventscheduler.com</p>
      <p className="text-sm mb-4">📞 +91 98765 43210</p>
    
    </div>

  </div>

  <div className="border-t border-gray-700 py-4 text-center text-sm">
    © 2026 Event Scheduler. All rights reserved.
  </div>
</footer>

    </div>
  );
}

export default UserPage;
