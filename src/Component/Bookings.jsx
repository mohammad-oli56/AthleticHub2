import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

const Bookings = () => {
    const { userprofile } = useContext(AuthContext);
    const [book, setBook] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (userprofile?.email) {
            fetch(`http://localhost:8000/booking-found-by-email?email=${userprofile.email}`)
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
    }, [userprofile?.email]); // ✅ dependency so it only fetches when email is ready

    if (loading) return <p className="text-center">Loading bookings...</p>;

    return (
        <div className="p-4">
            <h2 className="text-2xl font-semibold mb-4">Your Bookings: {book.length}</h2>
            {book.length === 0 ? (
                <p>No bookings found.</p>
            ) : (
                <ul className="space-y-3 ">
                    {book.map((item, idx) => (
                       <div className='flex justify-between border p-4 rounded bg-gray-100 text-black'>
                        <div>
                             <li key={idx} className="flex gap-50 ">
                            <p><strong>Event:</strong> {item.eventName}</p>
                            <p><strong>Date:</strong> {item.eventDate}</p>
                            <p><strong>Location:</strong> {item.location}</p>
                        </li>
                        </div>
                        <div>
                            <button>x</button>
                        </div>
                       </div>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Bookings;
