import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { motion } from "framer-motion";
import { Head, Link } from '@inertiajs/react';
import SectionComp from './Partials/SectionComp';
import { useState } from 'react';

export default function Index({ sections, links, can }) {

    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href='#'>CMS</Link></li>
                        <li className="breadcrumb-item active">Section</li>
                    </ol>
                    <h4 className="main-title mb-0">Sections Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">WIth Section management you can manage all the CMS sections. With Section Management use can Create, Update, Edit and Delete the CMS Sections. </p>
                </div>
            </div>

            <div>
                <SectionComp sections={sections} links={links} />
            </div>


        </AuthenticatedLayout>
    );
}







