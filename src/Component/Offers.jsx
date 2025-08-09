import React, { useState } from 'react';

const Offers = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Handle subscription
  const handleSubscription = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail(''); // Reset email after subscription
    }
  };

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

      {/* Newsletter Section */}
      <section className="py-12 bg-gray-100">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Stay Updated with Our Latest News
          </h3>
          <p className="text-lg text-gray-700 mb-8">
            Subscribe to our newsletter and get exclusive updates, new event announcements, and discounts straight to your inbox!
          </p>

          {/* Subscription Form */}
          {isSubscribed ? (
            <p className="text-lg font-semibold text-green-600">
              Thank you for subscribing! You'll be the first to know about our latest offers and news.
            </p>
          ) : (
            <form onSubmit={handleSubscription} className="flex justify-center items-center gap-4">
              <input
                type="email"
                className="px-4 py-2 w-80 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-6 py-2 rounded-lg font-semibold transition duration-200"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Section for Exclusive Event News */}
      <section className="py-12 bg-blue-50">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Exclusive Updates & New Events
          </h3>
          <p className="text-lg text-gray-700 mb-6">
            Be the first to know about new events, upcoming promotions, and exclusive offers only available to our newsletter subscribers!
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h4 className="text-xl font-semibold text-gray-800 mb-2">New Swimming Championship</h4>
              <p className="text-gray-700 text-sm">
                Join us for the annual swimming championship and showcase your skills! Early bird registration ends soon.
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Exclusive Sprinting Meet</h4>
              <p className="text-gray-700 text-sm">
                Don’t miss our exclusive sprinting meet with professional athletes. Limited spots available!
              </p>
            </div>
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h4 className="text-xl font-semibold text-gray-800 mb-2">Athlete Discounts Coming Soon</h4>
              <p className="text-gray-700 text-sm">
                As a newsletter subscriber, you’ll receive exclusive discounts for all upcoming events. Stay tuned!
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offers;
