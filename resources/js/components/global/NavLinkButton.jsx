import React from 'react';
import { Link, usePage } from '@inertiajs/react';

function NavLinkButton({ label, link, linkCss }) {
    const { url } = usePage();

    return (
        <Link
            href={link}
            as="button"
            className={`btn cursor-pointer text-sm border rounded-sm py-1.5 px-4 mx-2 text-white hover:bg-yellow-500 ${linkCss} ${url == link ? 'bg-yellow-500' : 'bg-yellow-600'} transition`}
        >
            {label}
        </Link>
    )
}

export default NavLinkButton