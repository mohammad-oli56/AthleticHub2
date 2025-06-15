import { Link } from 'react-router';
import amination from '.././assets/animation-2/Animation - 1749915546973.json'
import Lottie from 'lottie-react';
const Error = () => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
            <Lottie animationData={amination} style={{width:300}}></Lottie>
            <h2 className="text-3xl font-semibold mt-4 text-gray-800">Page Not Found</h2>
            <p className="text-gray-600 mt-2 text-center max-w-md">
                Sorry, the page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>
            <Link
                to="/"
                className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition duration-200"
            >
                Go to Homepage
            </Link>
        </div>
    );
};

export default Error;
