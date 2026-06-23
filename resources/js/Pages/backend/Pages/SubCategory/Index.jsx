
import { Head, Link } from '@inertiajs/react';
import Footer from '@/Layouts/backend/Footer';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import SubCategoryTable from './Partials/SubCategoryTable';

export default function Index({ sub_categories, links, searchTerm, can }) {

    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href={route('admin.dashboard')}>Home</Link></li>
                        <li className="breadcrumb-item active"><Link href={route('admin.components')}>Component</Link></li>
                        <li className="breadcrumb-item active">Sub-Category</li>
                    </ol>
                    <h4 className="main-title mb-0">Sub-Category Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">Manage all the sub_categories for your product. With Category Management user can create a new category, update the existing category & remove category. </p>
                </div>

            </div>
            {can.create && (
                <div className='mb-5 w-full d-flex'>
                    <Link href={route('sub_categories.create')} className="btn btn-primary d-flex align-items-center gap-2 w-auto"><i className='ri-add-circle-line fs-18 lh-1'></i>Create Category</Link>
                </div>
            )}

            <div>
                <SubCategoryTable sub_categories={sub_categories} links={links} search={searchTerm} can={can} />
                
            </div>
        </AuthenticatedLayout>


    );
}
