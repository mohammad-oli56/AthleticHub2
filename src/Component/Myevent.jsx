import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import Myeventcard from './Myeventcard';
import { Helmet } from 'react-helmet';

const Myevent = () => {
    const { userprofile,setMyevents } = useContext(AuthContext);
    const [myevent, setMyevent] = useState([]);

    useEffect(() => {
            setMyevents(myevent.length);
        // eslint-disable-next-line react-hooks/exhaustive-deps
        }, [myevent]);

    useEffect(() => {
        if (userprofile?.email) {
            fetch(`https://assingment-11.vercel.app/event-email?email=${userprofile.email}`)
                .then(res => res.json())
                .then(data => {
                    setMyevent(data);
                })
                .catch(error => {
                    console.error("Error fetching events:", error);
                });
        }
    }, [userprofile?.email]);

    const handleDelete = (deleteId) => {
        setMyevent(prev => prev.filter(event => event._id !== deleteId));
    };

    return (
        <>
        <Helmet>
            <title>AthleticHub-My-Event</title>
        </Helmet>
        <div className="p-4 space-y-4">
            <h2 className="text-2xl font-semibold text-blue-500">My Events ({myevent.length})</h2>
            {myevent.length === 0 ? (
                <p className="text-gray-500">No Event added yet.</p>
            ) : (
                <div className="grid grid-cols-1 gap-6">
                    {myevent.map((even, index) => (
                        <Myeventcard key={index} even={even} onDelete={handleDelete} />
                    ))}
                </div>
            )}
        </div>
        </>
    );
};

export default Myevent;
