import React from 'react';
import { usePage } from '@inertiajs/react';
import Header from '@/components/appLayout/Header';
import FlashMessage from '../components/global/FlashMessage';
import Footer from '@/components/appLayout/Footer';

function Layout({ children }) {
    const { flash } = usePage().props;
    
    return (
        <>
            {/* HEADER */}
            <Header />

            {/* flash message */}
            {flash.success && <FlashMessage type="success" message={flash.success} />}
            {flash.error && <FlashMessage type="error" message={flash.error} />}

            {/* MAIN - app content */}
            <main className='container mx-auto'>
                {children}
            </main>

            {/* FOOTER */}
            <Footer />
        </>
    )
}

export default Layout