import React from 'react';
import { Link } from '@inertiajs/react';

function LogoutOption() {
    return (
        <Link
            href="/logout"
            method="post"
            as="button"
            className='text-sm border rounded-sm py-1.5 px-4 mx-2 cursor-pointer text-white bg-red-900 hover:bg-red-700 transition'
        >
            Logout
        </Link>
    )
}

export default LogoutOption