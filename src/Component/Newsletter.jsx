import React from 'react';

const Newsletter = () => {
    return (
        <div>
            <section className="py-12 bg-gray-900 text-white">
                <div className="container mx-auto text-center">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">
                        Subscribe to Our Newsletter
                    </h2>
                    <p className="text-gray-300 mb-6">
                        Get updates on upcoming events like Sprinting, High Jump, and exclusive athlete offers.
                    </p>
                    <form className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-4 py-2 rounded text-black w-full sm:w-auto"
                        />
                        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded font-medium transition duration-200">
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Newsletter;