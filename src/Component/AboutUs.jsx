import React from 'react';

const team = [
  {
    name: "Sarah Johnson",
    role: "Co-Founder & CEO",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Mark Thompson",
    role: "CTO",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Emily Carter",
    role: "Product Designer",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Daniel Lee",
    role: "Lead Developer",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
];

const AboutUs = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      {/* Hero */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">About Us</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          We are on a mission to connect athletes, organizers, and sports lovers through a powerful, easy-to-use platform.
        </p>
      </div>

      {/* About Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-20">
        <div>
          <img
            src="https://upperhand.com/wp-content/uploads/2024/07/Blog-Featured-Image-45-1024x576.png"
            alt="Our Mission"
            className="w-full h-80 object-cover rounded-lg shadow-lg"
          />
        </div>
        <div>
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            Who We Are 🎯
          </h2>
          <p className="text-gray-600 mb-4">
            Founded in 2025, our platform was born from a simple idea: to make it easier for athletes and sports enthusiasts to discover, join, and create local athletic events.
          </p>
          <p className="text-gray-600">
            Whether you're a marathon runner, a weekend warrior, or a community coach, we provide the tools to connect, organize, and grow together.
          </p>
        </div>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center mb-20">
        <div className="bg-white shadow rounded-lg p-6">
          <div className="text-4xl mb-2">🌍</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Global Reach</h3>
          <p className="text-gray-600 text-sm">Thousands of events and users from over 20 countries.</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <div className="text-4xl mb-2">⚡</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Fast & Reliable</h3>
          <p className="text-gray-600 text-sm">Secure infrastructure and instant event booking support.</p>
        </div>
        <div className="bg-white shadow rounded-lg p-6">
          <div className="text-4xl mb-2">🤝</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Community First</h3>
          <p className="text-gray-600 text-sm">We value people, teamwork, and inclusive participation.</p>
        </div>
      </div>

      {/* Team Section */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Meet the Team 👥</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Our passionate and diverse team works tirelessly to build the best experience for athletes and organizers worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {team.map((member, index) => (
          <div key={index} className="text-center">
            <img
              src={member.image}
              alt={member.name}
              className="w-28 h-28 mx-auto rounded-full mb-4 border-4 border-blue-100"
            />
            <h4 className="text-lg font-semibold text-gray-800">{member.name}</h4>
            <p className="text-sm text-gray-500">{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
