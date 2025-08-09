import React from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const supportTopics = [
  {
    id: 1,
    title: 'Getting Started',
    description: 'Learn how to create an account, find events, and register.',
    icon: '🚀',
  },
  {
    id: 2,
    title: 'Managing Your Bookings',
    description: 'View, update, or cancel your event registrations.',
    icon: '📅',
  },
  {
    id: 3,
    title: 'Creating Events',
    description: 'Guide for organizers to manage events effectively.',
    icon: '📝',
  },
  {
    id: 4,
    title: 'Payment & Billing',
    description: 'Understand billing, invoices, and payment issues.',
    icon: '💳',
  },
  {
    id: 5,
    title: 'Technical Issues',
    description: 'Fix login problems, performance issues, and bugs.',
    icon: '🛠️',
  },
  {
    id: 6,
    title: 'Account & Privacy',
    description: 'Manage your personal data and privacy settings.',
    icon: '🔐',
  },
  {
    id: 7,
    title: 'Community Guidelines',
    description: 'Learn how we keep our community respectful and safe.',
    icon: '📘',
  },
  {
    id: 8,
    title: 'Contact Support',
    description: 'Need help? Contact us via chat, email, or phone.',
    icon: '📞',
  },
];

const Support = () => {
  const handleSupportClick = (title) => {
    toast.success(`✅ "${title}" selected. We’ll quickly solve your problem!`, {
      position: "top-right",
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
          Support Center
        </h1>
        <p className="text-lg text-blue-400 max-w-2xl mx-auto">
          We're here to help. Explore the topics below or contact us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {supportTopics.map((topic) => (
          <div
            key={topic.id}
            onClick={() => handleSupportClick(topic.title)}
            className="cursor-pointer bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition duration-300 p-6 text-center"
          >
            <div className="text-4xl mb-4">{topic.icon}</div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              {topic.title}
            </h2>
            <p className="text-gray-600 text-sm">{topic.description}</p>
          </div>
        ))}
      </div>

      {/* Toast container */}
      <ToastContainer />
    </div>
  );
};

export default Support;
