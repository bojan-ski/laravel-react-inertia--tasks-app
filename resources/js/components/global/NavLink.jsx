import React from 'react';
import { Link, usePage } from '@inertiajs/react';

function NavLink({ label, link, linkCss }) {
    const { url } = usePage();

    return (
        <Link
            href={link}
            className={`text-white hover:underline ${linkCss} ${url == link ? 'text-yellow-500 font-bold' : ''} transition`}
        >
            {label}
        </Link>
    )
}

export default NavLink