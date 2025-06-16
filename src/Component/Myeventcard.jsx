import React from 'react';
import { Link } from 'react-router';  // ✅ Use 'react-router-dom' not 'react-router'
import Swal from 'sweetalert2';

const Myeventcard = ({ even, onDelete }) => {
    const { eventImageUrl, eventName, _id, description } = even;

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
                fetch(`http://localhost:8000/event-delete/${_id}`, {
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
            <div className='flex justify-between lg:w-2/3'>
                <div className="ml-5 p-2 text-blue-600 ">
                    <h2 className="card-title text-2xl font-bold">EventName: {eventName}</h2>
                    <p className="text-sm mt-2 italic text-blue-600">Description: {description}</p>
                </div>
                <div className="mt-4 flex flex-col items-center gap-1.5">
                    <Link to={`/update/${_id}`}>
                        <button className="btn btn-success w-20">Edit</button>
                    </Link>
                    <button onClick={handledelete} className="btn btn-error w-20 text-white">Delete</button>
                </div>
            </div>
        </div>
    );
};

export default Myeventcard;
