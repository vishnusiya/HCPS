import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    return (
        <>
            <Navbar />
            <main className="container mt-3">
                <Outlet />
            </main>
        </>
    );
};

export default Layout;
