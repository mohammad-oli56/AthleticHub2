import { useContext } from 'react';
import { Link, NavLink } from 'react-router';
import { AuthContext } from '../context/AuthContext';
import { GiRunningNinja } from "react-icons/gi";

const Navbar = () => {
    const { userprofile, handelLogout, books, myevents } = useContext(AuthContext)
    console.log(books.length)
    // console.log(userprofile)

    return (
        <>

            <div className="navbar sticky top-0 z-50 bg-blue-500/50 backdrop-blur-lg shadow-sm">
                <div className="navbar-start ">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            <NavLink to="/" className="btn">Home</NavLink>
                            <NavLink to="/about" className="btn">About</NavLink>
                            <NavLink to="/contact" className="">Contact</NavLink>
                            <NavLink to="/uppor" className="">Suppor</NavLink>
                            {
                                userprofile?.email && <>

                                    <NavLink to="/createven" className="btn">Create Even</NavLink>
                                    <NavLink to="/allevent" className="btn">All Even</NavLink>
                                    <NavLink to='/myevent' className="btn" >My Event</NavLink>
                                    <NavLink to='/bookings' className="btn" >My Bookings</NavLink>
                                </>
                            }




                        </ul>
                    </div>
                    <a className=" font text-2xl flex items-center"><GiRunningNinja /> AthleticHub</a>
                </div>


                <div className="navbar-center hidden lg:flex">

                    <ul className="menu menu-horizontal flex gap-3.5 px-1">
                        <NavLink to="/" className="">Home</NavLink>
                        <NavLink to="/allevent" className="">All Event</NavLink>
                        <NavLink to="/blog" className="">Blog</NavLink>
                        {
                            userprofile?.email && <NavLink to="/dashbord" className="">Dashbord</NavLink>
                        }

                        <NavLink to="/about" className="">About</NavLink>
                        <NavLink to="/contact" className="">Contact</NavLink>
                        {/* <NavLink to="/createven" className="btn">Create Even</NavLink>
                        <NavLink to="/update" className="btn">Manage Events</NavLink> */}
                    </ul>
                </div>


                <div className="navbar-end  ">
                    {!userprofile?.email ? (
                        <>
                            <Link to="/login" className="btn">Login</Link>
                            <Link to="/signup" className="btn">Sign-up</Link>
                        </>
                    ) : (
                        <>
                            {/* Profile Avatar with Hover Dropdown */}
                            <div className="relative group pr-3">
                                <div className="btn btn-ghost btn-circle avatar">
                                    <div className="w-10 h-10 rounded-full overflow-hidden ring ring-blue-500 ring-offset-base-100 ring-offset-2">
                                        <img
                                            src={userprofile?.photoURL || 'https://via.placeholder.com/40'}
                                            alt="user"
                                            className="object-cover w-full h-full"
                                        />
                                    </div>
                                </div>
                                <ul className="menu menu-sm absolute right-0 bg-base-100 text-green-700 rounded-box z-10 mt-3 w-72 p-2 shadow opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
                                    <li><span><strong>Email:  </strong> {userprofile?.email}</span></li>
                                    <li><span><strong>Name:</strong> {userprofile?.displayName || 'No Name'}</span></li>
                                    <li><span><strong>Bookings:  </strong> {books}</span></li>
                                    <li><span><strong>My-events:  </strong> {myevents}</span></li>
                                </ul>
                            </div>

                            <button
                                onClick={handelLogout}
                                className="btn btn-warning"
                            >
                                Sign-out
                            </button>
                        </>
                    )}

                </div>


            </div>

        </>
    );
};

export default Navbar;