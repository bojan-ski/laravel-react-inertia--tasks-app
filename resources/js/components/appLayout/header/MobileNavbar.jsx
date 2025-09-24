import React, { useState } from 'react';
import { usePage } from '@inertiajs/react';
import NavLink from '../../global/Navlink';

function MobileNavbar() {
    const { auth } = usePage().props;
    const [open, setOpen] = useState(false);

    return (
        <nav id="mobile-navbar" className="md:hidden">
            {/* Open/Close button */}
            <button
                onClick={() => setOpen(!open)}
                className="p-2 rounded-md border border-gray-300 focus:outline-none"
            >
                {/* hamburger icon */}
                {!open && (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M4 6h16M4 12h16M4 18h16"
                        />
                    </svg>
                )}

                {/* close icon */}
                {open && (
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M6 18L18 6M6 6l12 12"
                        />
                    </svg>
                )}
            </button>

            {/* Mobile Navbar */}
            {open && (
                <div className="mt-5 rounded-lg px-8 border absolute bg-gray-800">
                    <NavLink
                        label="Home"
                        link="/"
                        linkCss="block py-2 my-2"
                    />

                    <NavLink
                        label="Tasks"
                        link="/tasks"
                        linkCss="block py-2 my-2"
                    />

                    {auth.user && (
                        <NavLink
                            label="Profile"
                            link="/profile"
                            linkCss="block py-2 my-2"
                        />
                    )}
                </div>
            )}
        </nav>
    );
}

export default MobileNavbar
