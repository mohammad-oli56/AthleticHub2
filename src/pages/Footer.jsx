import React from 'react';
import { FaGithub, FaFacebook, FaTwitter } from 'react-icons/fa';
import { GiRunningNinja } from 'react-icons/gi';
import { NavLink } from 'react-router';

const Footer = () => {
    return (
        <div>
            <footer className="px-4 divide-y bg-[linear-gradient(215deg,_rgba(59,130,246,1),_rgba(30,58,138,1))]">
                <div className="container flex flex-col justify-between py-10 mx-auto space-y-8 lg:flex-row lg:space-y-0">
                    <div className="lg:w-1/3">
                       <a className=" font text-2xl flex items-center"><GiRunningNinja /> AthleticHub</a>
                    </div>

                    {/* Footer Links */}
                    <div className="grid grid-cols-2 text-sm gap-x-3 gap-y-8 lg:w-2/3 sm:grid-cols-4">
                        <div className="space-y-3">
                            <h3 className="tracking-wide uppercase text-shadow-blue-50 dark:text-gray-900">Company</h3>
                            <ul className="space-y-1">
                                  <NavLink to="/about" className="">About Us</NavLink>
                               <br />
                                <NavLink to="/contact" className="">Contact</NavLink>
                            </ul>
                        </div>
                        <div className="space-y-3">
                            <h3 className="tracking-wide uppercase dark:text-gray-900">Legal</h3>
                            <ul className="space-y-1">
                                <NavLink to="/privacy">
                                    <a rel="noopener noreferrer" href="#">Privacy Policy</a>

                                </NavLink>
                                <br />
                                <NavLink to="/terms">
                                   Terms of Service
                                </NavLink>
                            </ul>
                        </div>
                        <div className="space-y-3">
                            <h3 className="uppercase dark:text-gray-900">Follow Us</h3>
                            <div className="flex justify-start space-x-3">
                                <a rel="noopener noreferrer" href="https://www.facebook.com/" title="Facebook" className="flex items-center p-1">
                                    <FaFacebook size={20} />
                                </a>
                                <a rel="noopener noreferrer" href="https://twitter.com/" title="Twitter" className="flex items-center p-1">
                                    <FaTwitter size={20} />
                                </a>
                                <a rel="noopener noreferrer" href="https://github.com/mohammad-oli56" title="Github" className="flex items-center p-1">
                                    <FaGithub size={20} />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="py-6 text-sm text-center text-white">© 2025 AthleticHub. All rights reserved.</div>
            </footer>
        </div>
    );
};

export default Footer;
