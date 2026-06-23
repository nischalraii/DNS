import { Link, usePage } from '@inertiajs/react';
import MegaMenuUI from './Partials/MenuUI';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';

export default function Index({ menusData, searchTerm, can, links,sub_categories, categories }) {

    

    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href={route('admin.dashboard')} className='text-primary'>Home</Link></li>
                        <li className="breadcrumb-item active">Menu</li>
                    </ol>
                    <h4 className="main-title mb-0">Menu Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">Manage all menu items for your e-commerce website, including structure and order. Easily create, edit, or remove menu items.</p>
                </div>
            </div>

            <MegaMenuUI sub_categories={sub_categories} categories={categories} menus={menusData} can={can}/>


        </AuthenticatedLayout>
    );
}


