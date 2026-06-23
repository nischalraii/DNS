import PaginationComponent from '@/Components/PaginationComponent';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Link } from '@inertiajs/react';
import { Rating } from '@mui/material';
import { useState } from 'react';

import BackReviewComp from './Partials/BackReviewComp';


export default function Index({ reviews, links }) {

    console.log(links);



    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href={route('admin.dashboard')} className='text-primary'>Home</Link></li>
                        <li className="breadcrumb-item active"><Link href='/admin/products' className='text-primary'>Products</Link></li>
                        <li className="breadcrumb-item">Reviews</li>
                    </ol>
                    <h4 className="main-title mb-0">Manage Reviews</h4>
                    <p className="text-secondary mt-3">With Review Management user can view all review. </p>
                </div>
            </div>

            <div className='my-4'>
                <h5 className="fs-5 text-black">Review List</h5>
                <span className=''>Get all the product data from the list below.</span>
            </div>

            <div className='grid grid-cols-2 gap-8'>
                {reviews.length > 0 && reviews.map((item, index) => {
                    console.log(item);

                    return (
                        <div key={index}>
                            <BackReviewComp item={item} />
                        </div>
                    )
                })}
            </div>
            <div className='mt-8'>
                <PaginationComponent links={links} />
            </div>


        </AuthenticatedLayout>

    );
}
