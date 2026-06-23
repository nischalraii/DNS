import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import ProductTable from './Partials/ProductTable';
import { useState } from 'react';


export default function Index({ products, links, searchTerm, can }) {
    

    const [isOpen, setIsOpen] = useState(false);

    const handleAddFromCSV = (e) => {
        e.preventDefault();
        setIsOpen(!isOpen);
    }


    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href={route('admin.dashboard')} className='text-primary'>Home</Link></li>
                        <li className="breadcrumb-item active"><Link href='/admin/products' className='text-primary'>Products</Link></li>
                        <li className="breadcrumb-item">Manage Products</li>
                    </ol>
                    <h4 className="main-title mb-0">Manage Product</h4>
                    <p className="text-secondary mt-3 w-70">With Product Management user can create a new product, update the existing product details & remove the product. </p>
                </div>
            </div>

            {can.create && (
                <div className='mb-5 w-full d-flex gap-4'>
                    <Link href="/admin/products/create" className="btn btn-primary d-flex align-items-center gap-2 w-auto"><i className='ri-add-circle-line fs-18 lh-1'></i>Create New Product</Link>
                </div>
            )}
            <div className=''>
                <ProductTable products={products} links={links} search={searchTerm} can={can} />
            </div>

        </AuthenticatedLayout>

    );
}
