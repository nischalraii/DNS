import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import ProductTable from './Partials/TrashedProductTable';
import { useState } from 'react';


export default function Index({ products, links, searchTerm, can }) {

    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href={route('admin.dashboard')} className='text-primary'>Home</Link></li>
                        <li className="breadcrumb-item active"><Link href='/admin/products' className='text-primary'>Products</Link></li>
                        <li className="breadcrumb-item">Manage Trashed Products</li>
                    </ol>
                    <h4 className="main-title mb-0">Manage Trashed Product</h4>
                    <p className="text-secondary mt-3 w-70">With Trashed Product Management user can managed trashed product, restore the trashed product or delete the trashed product. </p>
                </div>
            </div>

            <div className=''>
                <ProductTable products={products} links={links} search={searchTerm} can={can} />
            </div>

        </AuthenticatedLayout>

    );
}
