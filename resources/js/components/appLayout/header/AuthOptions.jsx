import React from 'react'
import { usePage } from '@inertiajs/react';
import NavLinkButton from '../../global/NavLinkButton';
import LogoutOption from './LogoutOption';

function AuthOptions() {
    const { auth } = usePage().props;  
    
    return (
        <div className="auth-features">
            {!auth.user ? (
                <>
                    <NavLinkButton label="Register" link="/register" />
                    <NavLinkButton label="Login" link="/login" />
                </>
            ) : (
                <LogoutOption />
            )}
        </div>
    )
}

export default AuthOptions