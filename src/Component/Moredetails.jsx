import React, { useContext } from 'react';
import { MdArrowBack } from 'react-icons/md';
import { Link, useLoaderData, useNavigate } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Moredetails = () => {
    const { userprofile } = useContext(AuthContext); // Get the userprofile from AuthContext
    const eventdata = useLoaderData(); // Get event data
    const { description, eventType, eventName, eventImageUrl, eventDate, creatorEmail, location, _id } = eventdata;
    const navigate = useNavigate(); // For navigation after booking
console.log(eventDate)
    // Handle booking submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const bookingData = Object.fromEntries(formData.entries());

        const payload = {
            ...bookingData,
            email: userprofile.email,
            eventId: eventdata._id,
        };

        try {
            const res = await fetch('https://assingment-11.vercel.app/book-event', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (res.status === 409) {
                toast.warn('You have already booked this event!', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "colored",
                });
            } else if (res.ok) {
                toast.success('Booking successful!', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "colored",
                });
                form.reset();
                navigate('/dashbord/bookings'); // Redirect to the bookings page
            } else {
                toast.error('Booking failed. Please try again.', {
                    position: "top-right",
                    autoClose: 5000,
                    hideProgressBar: false,
                    closeOnClick: true,
                    pauseOnHover: true,
                    draggable: true,
                    theme: "colored",
                });
            }

            document.getElementById('my_modal_4')?.close(); // Close the modal safely
        } catch (err) {
            console.error("Booking error:", err);
            toast.error("Something went wrong. Please try again.", {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                theme: "colored",
            });
            document.getElementById('my_modal_4')?.close();
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <div className="card card-side shadow-xl bg-white max-w-4xl w-full rounded-lg overflow-hidden border bg-gradient-to-r from-gray-100 to-gray-200 border-gray-200">
                <figure className="w-1/2">
                    <img
                        src={eventImageUrl || "https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"}
                        alt={eventName || "Event"}
                        className="object-cover h-full w-full"
                    />
                </figure>
                <div className="card-body w-1/2 text-gray-800 space-y-4">
                    <h2 className="text-2xl font-bold text-indigo-600">Event Name: {eventName}</h2>
                    <p className="text-gray-600"><span className="font-semibold">Type: </span> {eventType}</p>
                    <p className="text-gray-600"><span className="font-semibold">Date: </span> {eventDate}</p>
                    <p className="text-gray-700"><span className="font-semibold">Location:</span> {location}</p>
                    <p className="text-gray-600"><span className="font-semibold">Created by: </span> {creatorEmail}</p>
                    <p className="text-gray-700"><span className="font-semibold">Description:</span> {description}</p>

                    <div className="card-actions mt-4 flex justify-between">
                        <button
                            onClick={() => navigate('/allevent')}
                            className="btn bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-2 rounded"
                        >
                            <MdArrowBack /> Back
                        </button>

                        {/* Conditional rendering of the Book Event button */}
                        {userprofile?.email ? (
                            <button
                                className="btn bg-green-600 text-white hover:bg-green-700"
                                onClick={() => document.getElementById('my_modal_4').showModal()}
                            >
                                Book Event
                            </button>
                        ) : (
                            <button
                                className="btn bg-blue-600 text-white hover:bg-blue-700"
                                onClick={() => navigate('/login')}
                            >
                                Login to Book Event
                            </button>
                        )}

                        {/* Modal for Booking */}
                        <dialog id="my_modal_4" className="modal">
                            <div className="modal-box bg-white w-11/12 max-w-5xl">
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-black">Event Name</label>
                                        <input
                                            readOnly
                                            value={eventName}
                                            type="text"
                                            name="eventName"
                                            className="w-full border border-black rounded-md p-2 placeholder-black text-black"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-black">Event Type</label>
                                        <input
                                            readOnly
                                            value={eventType}
                                            type="text"
                                            name="eventType"
                                            className="w-full border border-black rounded-md p-2 placeholder-black text-black"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-black">Event Date</label>
                                        <input
                                            readOnly
                                            value={eventDate}
                                            type="text"
                                            name="eventDate"
                                            className="w-full border border-black rounded-md p-2 placeholder-black text-black"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1 text-black">Location</label>
                                        <input
                                            readOnly
                                            value={location}
                                            type="text"
                                            name="location"
                                            className="w-full border border-black rounded-md p-2 placeholder-black text-black"
                                        />
                                    </div>

                                    <p className="text-red-700">
                                        <small>Check all data carefully before booking.</small>
                                    </p>
                                    <div className="modal-action">
                                        <button
                                            type="submit"
                                            className="btn w-full bg-green-600 text-white hover:bg-green-700"
                                        >
                                            Submit Booking
                                        </button>
                                    </div>
                                    <Link to="/allevent">
                                        <button className="btn w-full">Back</button>
                                    </Link>
                                </form>
                            </div>
                        </dialog>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Moredetails;
