import React from 'react';
import Header from '@/components/appLayout/Header';
import Footer from '@/components/appLayout/Footer';

function Layout({ children }) {
    return (
        <>
            <Header />

            <main className='container mx-auto'>
                {children}
            </main>

            <Footer />
        </>
    )
}

export default Layout