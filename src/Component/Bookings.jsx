import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { MdDeleteForever } from 'react-icons/md';
import Swal from 'sweetalert2';
import { TiDeleteOutline } from 'react-icons/ti';
import { Helmet } from 'react-helmet';

const Bookings = () => {
    const { userprofile, setBooks } = useContext(AuthContext);
    const [book, setBook] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setBooks(book.length);
    }, [book]);
    // useEffect(() => {
    //     const timeout = setTimeout(() => {
    //         setLoading(false);
    //     }, 700);

    //     return () => clearTimeout(timeout);
    // }, []);

    useEffect(() => {
        if (userprofile?.email) {
            fetch(`https://assingment-11.vercel.app/booking-found-by-email?email=${userprofile.email}`)
                .then(res => res.json())
                .then(data => {
                    setBook(data);

                    setLoading(false);
                })
                .catch(error => {
                    console.error("Error fetching bookings:", error);
                    setLoading(false);
                });
        }
    }, [userprofile?.email]);


    const handleBookingDelete = (id) => {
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
                // Instantly remove the item from the UI
                setBook(prev => prev.filter(item => item._id !== id));

                fetch(`https://assingment-11.vercel.app/booking-delete/${id}`, {
                    method: 'DELETE'
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.deletedCount) {
                            Swal.fire("Error", "Could not delete the booking from the server.", "error");
                        } else {
                            Swal.fire("Deleted!", "Your booking has been deleted.", "success");
                        }
                    })
                    .catch(err => {
                        console.error("Error deleting booking:", err);
                        Swal.fire("Error", "Could not delete the booking from the server.", "error");
                    });
            }
        });
    };



    if (loading) return <p className="text-center">Loading bookings...</p>;

    return (
        <>
            <Helmet>
                <title>AthleticHub-Bookings</title>
            </Helmet>
            <div className="">
                <h2 className="text-2xl font-semibold mb-4">Your Bookings: {book.length}</h2>
                {book.length === 0 ? (
                    <p>No bookings found.</p>

                ) : (
                    <ul className="space-y-3">
                        {book.map((item) => (
                            <li key={item._id} className='flex justify-between border p-4 rounded border-gray-200 bg-white text-black'>
                                <div>
                                    <p><strong>Event:</strong> {item.eventName}</p>
                                    <p><strong>Date:</strong> {item.eventDate}</p>
                                    <p><strong>Location:</strong> {item.location}</p>
                                </div>
                                <div>
                                    <button
                                        onClick={() => handleBookingDelete(item._id)}
                                        className="text-red-600 hover:text-red-800 tooltip"
                                        data-tip="Delete this item"
                                        aria-label="Delete Booking"
                                    >
                                        {/* <MdDeleteForever  /> */}
                                        <TiDeleteOutline size={25} />
                                    </button>

                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </>
    );
};

export default Bookings;
