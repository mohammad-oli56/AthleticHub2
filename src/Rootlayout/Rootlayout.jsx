import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navbar';
import Footer from '../pages/Footer';

const Rootlayout = () => {
    return (
        <div >
            <Navbar></Navbar>
            <div className="min-h-[calc(100vh-116px)] max-w-screen bg-gray-50  mx-auto ">
                <Outlet />
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Rootlayout;