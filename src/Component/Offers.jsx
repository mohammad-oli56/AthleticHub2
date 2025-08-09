import React from 'react';

const Offers = () => {
    return (
        <div>
            <section className="py-12 bg-yellow-50">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Special Offers Just for You!
        </h2>
        <p className="text-lg text-gray-700 mb-6">
          Book any two events and get 20% off on your next event. Valid for Hurdle Race, Swimming, Sprinting, and more!
        </p>
        <button className="bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-2 rounded-lg font-semibold transition duration-200">
          View All Offers
        </button>
      </div>
    </section>
        </div>
    );
};

export default Offers;