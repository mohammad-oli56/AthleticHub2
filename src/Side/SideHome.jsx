import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useLoaderData } from 'react-router';
import { ToastContainer, toast } from 'react-toastify';
import {
  FaUser, FaEnvelope, FaRegCommentDots, FaRegStar, FaCalendarAlt,
  FaCrown, FaPen
} from 'react-icons/fa';
import 'react-toastify/dist/ReactToastify.css';

import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const SideHome = () => {
  const data = useLoaderData();
  const { userprofile } = useContext(AuthContext);
  const [message, setMessage] = useState('');

  const handleSendMessage = () => {
    if (message.trim()) {
      toast.success('Message sent successfully!');
      setMessage('');
    } else {
      toast.error('Please type a message!');
    }
  };

  // Chart data (dummy)
  const chartData = {
    labels: ['Events', 'Messages', 'Reviews', 'Bookings'],
    datasets: [
      {
        label: 'Activity Overview',
        data: [data.length, 12, 6, 3],
        backgroundColor: ['#3B82F6', '#9333EA', '#F59E0B', '#10B981'],
        borderRadius: 8,
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto  ">
      <ToastContainer />

      {/* Profile Section */}
      <div className="bg-white shadow rounded-lg p-6 mb-8 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center space-x-4">
          <img
            src={userprofile?.photoURL || 'https://www.w3schools.com/w3images/avatar2.png'}
            alt="User"
            className="w-20 h-20 rounded-full object-cover border"
          />
          <div>
            <h2 className="text-2xl font-bold text-black">{userprofile?.displayName || 'User Name'}</h2>
            <p className="text-black">{userprofile?.email || 'user@example.com'}</p>
          </div>
        </div>
        <button className="mt-4 md:mt-0 flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md">
          <FaPen /> Edit Profile
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <div className="bg-white shadow rounded-lg p-4 text-center">
          <FaCalendarAlt className="text-blue-600 text-3xl mx-auto mb-2" />
          <h3 className="font-semibold text-black">Events</h3>
          <p className="text-2xl font-bold text-blue-600">{data.length}</p>
        </div>

        

        <div className="bg-white shadow rounded-lg p-4 text-center">
          <FaRegCommentDots className="text-purple-600 text-3xl mx-auto mb-2" />
          <h3 className="font-semibold text-black">Messages</h3>
          <p className="text-2xl font-bold text-purple-600">12</p>
        </div>

        <div className="bg-white shadow rounded-lg p-4 text-center">
          <FaRegStar className="text-yellow-500 text-3xl mx-auto mb-2" />
          <h3 className="font-semibold text-black">Rating</h3>
          <p className="text-2xl font-bold text-yellow-500">4.8</p>
        </div>

        <div className="bg-white shadow rounded-lg p-4 text-center">
          <FaCrown className="text-pink-500 text-3xl mx-auto mb-2" />
          <h3 className="font-semibold text-black">Plan</h3>
          <p className="text-2xl font-bold text-pink-500">Pro Member</p>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white shadow rounded-lg p-6 mb-10">
        <h3 className="text-xl font-bold text-black mb-4">Activity Overview</h3>
        <Bar data={chartData} options={chartOptions} />
      </div>

      {/* Chat Section */}
      <div className="bg-white shadow rounded-lg p-6 mb-10">
        <h3 className="text-xl font-bold text-black mb-4">Chat with Support</h3>
        <textarea
          rows="4"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="w-full border border-gray-300 rounded-md p-3 text-black mb-3"
        />
        <button
          onClick={handleSendMessage}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md"
        >
          Send Message
        </button>
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white shadow rounded-lg p-6 mb-10">
        <h3 className="text-xl font-bold text-black mb-4">Recent Activity</h3>
        <ul className="text-black list-disc pl-6 space-y-2">
          <li>Joined the <strong>Fall Sprint</strong> event.</li>
          <li>Reviewed the <strong>Swimming Meetup</strong>.</li>
          <li>Updated profile picture.</li>
        </ul>
      </div>
    </div>
  );
};

export default SideHome;
