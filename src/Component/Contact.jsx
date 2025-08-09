import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Thanks! We’ve received your message and will get back to you shortly.', {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
    });

    // Reset form or send data to backend if needed
    e.target.reset();
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <ToastContainer />

      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          We’d love to hear from you! Whether you're an athlete, organizer, or supporter—reach out to us.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="flex items-start space-x-4">
            <div className="text-blue-600 text-2xl">
              <FaPhoneAlt />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Phone</h3>
              <p className="text-gray-600">+1 (555) 123-4567</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="text-blue-600 text-2xl">
              <FaEnvelope />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Email</h3>
              <p className="text-gray-600">support@athletichub.com</p>
            </div>
          </div>
          <div className="flex items-start space-x-4">
            <div className="text-blue-600 text-2xl">
              <FaMapMarkerAlt />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800">Location</h3>
              <p className="text-gray-600">123 Stadium Road, San Francisco, CA</p>
            </div>
          </div>

          <img
            src="https://zoets.b-cdn.net/wp-content/uploads/2017/03/Customer-Service-Excellence-Training-Course.webp"
            alt="Contact"
            className="rounded-lg shadow-lg mt-8"
          />
        </div>

        {/* Contact Form */}
        <div className="bg-white shadow-xl rounded-lg p-8">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label className="block mb-1 text-gray-700 font-medium">Your Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                className="w-full text-black border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-700 font-medium">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                className="w-full text-black border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-700 font-medium">Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Your message..."
                className="w-full text-black border border-gray-300 px-4 py-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
