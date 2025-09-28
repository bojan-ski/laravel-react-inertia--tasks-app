import React from 'react';
import Logo from '../global/Logo';
import MobileNavbar from './header/MobileNavbar';
import DesktopNavbar from './header/DesktopNavbar';
import AuthOptions from './header/AuthOptions';

function Header() {
    return (
        <header className="header bg-gray-800 text-gray-300 py-4">
            <div className="container navbar mx-auto flex items-center justify-between">

                {/* logo */}
                <Logo />

                {/* mobile navbar */}
                <MobileNavbar />

                {/* desktop navbar */}
                <DesktopNavbar />

                {/* auth option */}
                <AuthOptions />

            </div>
        </header>
    )
}

export default Header