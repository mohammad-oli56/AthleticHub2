import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Component/Navbar';
import Footer from '../pages/Footer';

const Rootlayout = () => {
    return (
        <div >
            <Navbar></Navbar>
            <div className="min-h-[calc(100vh-116px)] max-w-screen-2xl bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] mx-auto px-8 md:px-12 lg:px-16">
                <Outlet />
            </div>
            <Footer></Footer>
        </div>
    );
};

export default Rootlayout;