import React, { useState, useEffect } from 'react';
import { CgMenuGridR } from 'react-icons/cg';
import { TfiMenuAlt } from 'react-icons/tfi';
import HomeCard from './HomeCard';
import { useLoaderData } from 'react-router';
import Tablecard from './Tablecard';

const Allevent = () => {
    const data = useLoaderData();

   
    const [isGrid, setIsGrid] = useState(() => {
        const storedValue = localStorage.getItem('viewMode');
        return storedValue ? JSON.parse(storedValue) : true;
    });

    
    useEffect(() => {
        localStorage.setItem('viewMode', JSON.stringify(isGrid));
    }, [isGrid]);

    return (
        <div className='bg-amber-50 w-full mx-auto p-5'>
            <div className='flex justify-between text-black items-center'>
                <h1>
                    All Events: <span className='font-bold'>{data.length}</span>
                </h1>
                <button
                    onClick={() => setIsGrid(prev => !prev)}
                    className="text-2xl hover:text-indigo-600 transition"
                    title="Toggle View Mode"
                >
                    {isGrid ? <TfiMenuAlt /> : <CgMenuGridR />}
                </button>
            </div>

            <hr className='border border-black border-dashed my-3' />

            <div className='text-black'>
                {isGrid ? (
                    <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                        {data.map(dat => (
                            <HomeCard key={dat._id} dat={dat} />
                        ))}
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="table text-sm">
                            <thead>
                                <tr className='text-black bg-gray-100'>
                                    <th>Event</th>
                                    <th>Date</th>
                                    <th className='text-center'>Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data.map((dat, index) => (
                                    <Tablecard key={index} dat={dat} />
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Allevent;
