import React, { useState } from 'react';
import { CgMenuGridR } from 'react-icons/cg';
import { TfiMenuAlt } from 'react-icons/tfi';
import HomeCard from './HomeCard';
import { useLoaderData } from 'react-router';
import Tablecard from './Tablecard';

const Allevent = () => {
    const data = useLoaderData()
    const [isGrid, setIsGrid] = useState(true); // true = Grid (CgMenuGridR), false = List (TfiMenuAlt)

    return (
        <div className='bg-[#48C9B0] w-full-8xl mx-auto p-5'>
            <div className='flex justify-between text-black items-center'>
                <h1>All Event</h1>
                <button onClick={() => setIsGrid(prev => !prev)} className="text-2xl">
                    {isGrid ? <CgMenuGridR /> : <TfiMenuAlt />}
                </button>
            </div>
            <hr className='border border-black border-dashed my-3' />
            <div className='text-black'>
                {isGrid ? (
                      <div className="overflow-x-auto">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Job</th>
                                    <th>Favorite Color</th>
                                    
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    data.map((dat, index) => (
                                        <Tablecard key={index} dat={dat} />
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>


                   
                ) : (


                         <div className='grid grid-cols-1 gap-2.5 lg:grid-cols-3'>
                        {
                            data.map(dat => <HomeCard key={dat._id} dat={dat}></HomeCard>)
                        }
                    </div>


                  

                )}
            </div>

        </div>
    );
};

export default Allevent;
