import React from 'react';
import { TbListDetails } from 'react-icons/tb';
import { Link } from 'react-router'; 
import { Tooltip } from 'react-tooltip';

const Tablecard = ({ dat }) => {
    const { eventImageUrl, eventName, eventDate, _id } = dat;

    return (
        <tr className="hover:bg-gray-200 transition-colors rounded-lg duration-200">
            {/* Event Image and Name */}
            <td className="py-4 px-6">
                <div className="flex items-center gap-4">
                    <div className="avatar">
                        <div className="mask mask-squircle w-14 h-14 border border-gray-200">
                            <img
                                src={eventImageUrl}
                                alt={eventName}
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div>
                        <div className="text-lg font-semibold text-gray-800">{eventName}</div>
                    </div>
                </div>
            </td>

            {/* Event Date */}
            <td className="py-4 px-6 text-gray-600 font-medium">
                {eventDate}
            </td>

            {/* Details Button */}
            <td className="py-4 px-6 text-center">
                <Link to={`/details/${_id}`}>
                    <button
                        className="btn btn-outline btn-sm text-indigo-600 border-indigo-400 hover:bg-indigo-100"
                        data-tooltip-id={`tooltip-${_id}`}
                        data-tooltip-content="Click to view event details"
                    >
                        <TbListDetails size={20} />
                    </button>
                </Link>
                <Tooltip id={`tooltip-${_id}`} place="top" effect="solid" />
            </td>
        </tr>
    );
};

export default Tablecard;
