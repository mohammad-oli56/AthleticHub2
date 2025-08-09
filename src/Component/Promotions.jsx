import React from 'react';

const Promotions = () => {
    return (
        <div>
            <section className="py-10 bg-gradient-to-r from-blue-500 to-indigo-700 text-white">
                <div className="container mx-auto text-center">
                    <h2 className="text-4xl font-bold mb-4">Exclusive Offer for Athletes!</h2>
                    <p className="mb-6 text-lg">
                        Get <span className="font-semibold">50% off</span> on your first booking for events like Hurdle Race, Swimming, Sprinting, High Jump, and Long Jump.
                    </p>
                    <button className="bg-white text-blue-700 px-6 py-2 rounded font-bold hover:bg-gray-100 transition duration-200">
                        Claim Your Discount Now
                    </button>
                </div>
            </section>
        </div>
    );
};

export default Promotions;
