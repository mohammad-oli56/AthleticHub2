import React from 'react';
import Lottie from 'lottie-react';
import animation from '../assets/The winner receives gold medal.json';
import { Link } from 'react-router'; // 🔁 FIXED this import

const Banner = () => {
    return (
        <section className="bg-gray-100 dark:text-gray-800 rounded-b-2xl w-full">
            <div className="flex flex-col lg:flex-row items-center justify-between  sm:px-10">
                
                {/* Text Section */}
                <div className="w-full lg:w-1/2 ml-10 text-center lg:text-left">
                    <h1 className="text-xl sm:text-3xl font-extrabold mb-6 leading-tight">
                        Welcome to Our <span className="text-violet-600">Sports Event</span> Hub
                    </h1>
                    <p className="text-lg text-gray-700 mb-8">
                        Discover upcoming events, join the excitement, and be part of an unforgettable sports journey.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                        <Link to="/allevent">
                            <button className="px-4 py-2 text-lg font-medium rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition">
                                View Events
                            </button>
                        </Link>
                        <Link to="/createven">
                            <button className="px-4 py-2 text-lg font-medium rounded-lg border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition">
                                Become a Creator
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Animation Section */}
                <div className="lg:w-1/3 mb-10 mr-20 lg:mb-0">
                    <Lottie animationData={animation} style={{ width: 400, height: 400 }} />
                </div>
            </div>
        </section>
    );
};

export default Banner;
