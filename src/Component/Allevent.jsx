import React, { useState, useEffect } from 'react';
import { CgMenuGridR } from 'react-icons/cg';
import { TfiMenuAlt } from 'react-icons/tfi';
import HomeCard from './HomeCard';
import { useLoaderData } from 'react-router';
import Tablecard from './Tablecard';
import { Helmet } from 'react-helmet';

const Allevent = () => {
    const data = useLoaderData();

    const [searchtext, setSearchtext] = useState("");
    const [filteredData, setFilteredData] = useState(data);

    const [isGrid, setIsGrid] = useState(() => {
        const storedValue = localStorage.getItem('viewMode');
        return storedValue ? JSON.parse(storedValue) : true;
    });

    // Store Grid/Table view in localStorage
    useEffect(() => {
        localStorage.setItem('viewMode', JSON.stringify(isGrid));
    }, [isGrid]);

    // Search submit handler
    const handelsearch = (e, text) => {
        e.preventDefault();

        if (text.trim() === "") {
            setFilteredData(data);
            return;
        }

       const searchevent = data.filter(even => 
  even.eventType.toLowerCase().includes(text.toLowerCase()) ||
  even.eventName.toLowerCase().includes(text.toLowerCase())
);


        setFilteredData(searchevent);
    };

    // Auto-reset filtered data when search box is cleared
    useEffect(() => {
        if (searchtext.trim() === "") {
            setFilteredData(data);
        }
    }, [searchtext, data]);

    

    return (
       <>
       <Helmet>
        <title>AthleticHub-All-Event</title>
       </Helmet>
       
        <div className='bg-gray-100 w-full mx-auto p-4 md:p-6'>
            <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-black'>
                <h1 className="text-lg md:text-xl font-semibold text-center md:text-left">
                    All Events: <span className='font-bold'>{filteredData.length}</span>
                </h1>

                {/* Search Box */}
                <form
                    onSubmit={(e) => handelsearch(e, searchtext)}
                    className="w-full md:w-1/2"
                >
                    <div className="flex items-center gap-2 px-4 py-2 bg-white/70 rounded-lg shadow-md backdrop-blur-sm">
                        <svg
                            className="w-5 h-5 text-gray-500"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                        >
                            <g
                                strokeLinejoin="round"
                                strokeLinecap="round"
                                strokeWidth="2.5"
                                fill="none"
                                stroke="currentColor"
                            >
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                            </g>
                        </svg>
                        <input
                            value={searchtext}
                            onChange={e => setSearchtext(e.target.value)}
                            type="search"
                            placeholder="Search.(Swimming, Sprinting, Long Jump, High Jump) or EventName"
                            className="flex-grow bg-transparent outline-none text-gray-700 placeholder-gray-500"
                        />
                        <input
                            type="submit"
                            value="Search"
                            className="ml-2 px-4 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition text-sm cursor-pointer"
                        />
                        {/* Clear Button */}
                        {searchtext && (
                            <button
                                type="button"
                                onClick={() => setSearchtext("")}
                                className="text-xs text-red-500 hover:underline ml-2"
                            >
                                Clear
                            </button>
                        )}
                    </div>
                </form>

                {/* View Toggle */}
                <div className="flex justify-center md:justify-end">
                    <button
                        onClick={() => setIsGrid(prev => !prev)}
                        className="text-2xl hover:text-indigo-600 transition"
                        title="Toggle View Mode"
                    >
                        {isGrid ? <TfiMenuAlt /> : <CgMenuGridR />}
                    </button>
                </div>
            </div>

            <hr className='border border-black border-dashed my-3' />

            {/* No Data Message */}
            {filteredData.length === 0 ? (
                <div className="text-center text-red-500 font-semibold py-10 text-lg">
                    No events found matching your search.
                </div>
            ) : isGrid ? (
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {filteredData.map(dat => (
                        <HomeCard key={dat._id} dat={dat} />
                    ))}
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table text-sm w-full">
                        <thead>
                            <tr className='text-black bg-gray-100'>
                                <th>EventName</th>
                                <th>Date</th>
                                <th className='text-center'>Details</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredData.map((dat, index) => (
                                <Tablecard key={index} dat={dat} />
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
       </>
    );
};

export default Allevent;
