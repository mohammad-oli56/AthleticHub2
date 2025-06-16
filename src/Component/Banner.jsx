import React from 'react';
import Lottie from 'lottie-react';
import animation from '../assets/Animation - 1749123596805.json';
import { Link } from 'react-router';

const Banner = () => {
    return (
        <section className="bg-gray-100 dark:text-gray-800  rounded-b-2xl">
            <div className="max-w-6xl mx-auto flex flex-col-reverse lg:flex-row items-center px-6 sm:px-10 lg:px-16 py-12 lg:py-20">
                
                {/* Text Section */}
                <div className="w-full lg:w-1/2 text-center lg:text-left">
                    <h1 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight">
                        Welcome to Our <span className="text-violet-600">Sports Event</span> Hub
                    </h1>
                    <p className="text-lg text-gray-700 mb-8">
                        Discover upcoming events, join the excitement, and be part of an unforgettable sports journey.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                       <Link to='/allevent'>
                        <button  className="px-8 py-3 text-lg font-medium rounded-lg bg-violet-600 text-white hover:bg-violet-700 transition">
                            View Events
                        </button>
                       </Link>
                       <Link to='/createven'>
                        <button  className="px-8 py-3 text-lg font-medium rounded-lg border-2 border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white transition">
                            Become a Creator
                        </button>
                       </Link>
                    </div>
                </div>

                {/* Animation Section */}
                <div className="w-full lg:w-1/2 mb-10 lg:mb-0">
                    <Lottie animationData={animation} className="w-full h-full max-h-[500px]" />
                </div>
            </div>
        </section>
    );
};

export default Banner;
