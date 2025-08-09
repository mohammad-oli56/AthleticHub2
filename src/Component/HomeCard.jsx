
import { Link } from 'react-router';
import { Tooltip } from 'react-tooltip';

const HomeCard = ({ dat }) => {
    const { eventImageUrl, eventName,location , _id,eventDate } = dat;
    console.log(dat) 
    return (
        <div className="card bg-white rounded-xl shadow-sm overflow-hidden transform transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg group">
            <figure className="overflow-hidden">
                <img
                    src={eventImageUrl}
                    alt={`Event: ${eventName}`}
                    className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </figure>
            <div className="card-body text-start px-6 pb-6 space-y-3">
                <h2 className="text-xl font-bold text-indigo-700 group-hover:text-indigo-800 transition-colors duration-300">
                  <span className='text-black'>Event Name:</span>  {eventName}
                </h2>
                <p className="text-gray-600 text-sm line-clamp-3">
                <span className='text-black'>Event Date:</span> {eventDate}
                </p>

                <p className="text-gray-600 text-sm line-clamp-3">
                <span className='text-black'>Event location:</span> {location}
                </p>
                <div className="card-actions justify-center mt-4">
                    <Link to={`/details/${_id}`}>
                        <button className="btn btn-outline border-indigo-500 text-indigo-600 hover:bg-indigo-500 hover:text-white transition-all duration-300" 
                         data-tooltip-id={`tooltip-${_id}`}
                        data-tooltip-content="Click to view event details"
                        >
                            More About
                        </button>
                    </Link>
                    <Tooltip id={`tooltip-${_id}`} place="top" effect="transparent" />
                </div>
            </div>
        </div>
    );
};

export default HomeCard;
