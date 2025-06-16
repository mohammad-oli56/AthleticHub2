import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navbar';
import Footer from '../pages/Footer';

const Rootlayout = () => {
    return (
        <div >
            <Navbar></Navbar>
            <div className="min-h-[calc(100vh-116px)] max-w-screen-2xl bg-blue-300  mx-auto px-8 md:px-12 lg:px-16">
                <Outlet />
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Rootlayout;