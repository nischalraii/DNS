import React from 'react';
import { usePage } from '@inertiajs/react';
import Sidebar from '@/Layouts/backend/Sidebar';
import Header from '@/Layouts/backend/Header';
import { Toaster, toast } from 'react-hot-toast';
import { useFlashMessage } from '@/Components/HandleToast';
import Footer from '@/Layouts/backend/Footer';

export default function AuthenticatedLayout({ header, children }) {

    const user = usePage().props?.auth?.user;
    const userRole = usePage().props?.auth.userRole;
    const flash = usePage().props?.flash
    const notifications = usePage().props?.notifications
    const access = usePage().props.access

    useFlashMessage(flash);

    return (
        <>
            <div>
                <Sidebar userRole={userRole} access={access} />
                <Header notifications={notifications} />
                <div id='content' className='content relative h-full mb-32'>
                    <div className='mx-5 px-3 pt-4'>
                        {children}
                    </div>
                </div>

                <div className='fixed-bottom content '>
                    <Footer />
                </div>


            </div>
            {/* Toast notification container */}
            <Toaster position="top-right" reverseOrder={false} containerStyle={{ zIndex: '999999999999' }} />
        </>
    );
}
