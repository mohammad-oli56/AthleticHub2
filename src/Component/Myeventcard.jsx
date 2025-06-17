import React from 'react';
import { MdDeleteForever, MdEditSquare } from 'react-icons/md';
import { RiDeleteBin6Line } from 'react-icons/ri';
import { Link } from 'react-router';  
import { Tooltip } from 'react-tooltip';
import Swal from 'sweetalert2';

const Myeventcard = ({ even, onDelete }) => {
    const {  description, eventType, eventName, eventImageUrl, eventDate, creatorEmail, location, _id  } = even;

    const handledelete = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                fetch(`https://assingment-11.vercel.app/event-delete/${_id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire("Deleted!", "Your event has been deleted.", "success");
                            onDelete(_id); // Call parent function to remove it from the list
                        } else {
                            Swal.fire("Error", "Event not found or could not be deleted.", "error");
                        }
                    })
                    .catch(err => {
                        console.error(err);
                        Swal.fire("Error", "Server error while deleting.", "error");
                    });
            }
        });
    };

    return (
        <div className="card lg:card-side bg-green-50 shadow-md rounded-lg border border-green-200">
            <figure className="w-full lg:w-1/3 h-fit overflow-hidden">
                <img
                    src={eventImageUrl}
                    alt={eventName}
                    className="object-cover w-full h-full"
                />
            </figure>
            <div className='ml-5'>
                <div className=" p-2 text-blue-600 ">
                    <h2 className="card-title text-2xl font-bold">EventName: {eventName}</h2>
                    <p>eventType: {eventType}</p>
                    <p>eventDate: {eventDate}</p>
                    <p>location: {location}</p>
                    <p>creatorEmail: {creatorEmail}</p>
                    <p className="text-sm mt-2 italic text-blue-600">Description: {description}</p>
                </div>
                <div className="m-3 flex  items-center gap-1.5">
                    <Link to={`/update/${_id}`}>
                        <button className="btn btn-success  tooltip" data-tip="Edit this item">
                            <MdEditSquare /> 
                        </button>
                    </Link>



                    <button onClick={handledelete} className="btn btn-error  text-white tooltip" data-tip="Delete this item"> <RiDeleteBin6Line /></button>
                </div>
            </div>
        </div>
    );
};

export default Myeventcard;
