
import { Link } from 'react-router';

const HomeCard = ({ dat }) => {
    const { eventImageUrl, eventName, description, _id } = dat;

    return (
        <div className="card bg-white rounded-xl shadow-sm overflow-hidden transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg group">
            <figure className="overflow-hidden">
                <img
                    src={eventImageUrl}
                    alt={`Event: ${eventName}`}
                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </figure>
            <div className="card-body text-center px-6 pb-6 space-y-3">
                <h2 className="text-xl font-bold text-indigo-700 group-hover:text-indigo-800 transition-colors duration-300">
                    {eventName}
                </h2>
                <p className="text-gray-600 text-sm line-clamp-3">
                    {description}
                </p>
                <div className="card-actions justify-center mt-4">
                    <Link to={`/details/${_id}`}>
                        <button className="btn btn-outline border-indigo-500 text-indigo-600 hover:bg-indigo-500 hover:text-white transition-all duration-300">
                            More About
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HomeCard;
