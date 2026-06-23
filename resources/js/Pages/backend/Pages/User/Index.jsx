import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import UserTable from './Partials/UserTable';

export default function Index({ users, can }) {
    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div className='card-body'>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href="#">Configuration</Link></li>
                        <li className="breadcrumb-item active"><Link href={route('admin.settings')}>System Setting</Link></li>
                        <li className="breadcrumb-item active">User</li>
                    </ol>
                    <h4 className="main-title mb-0">User Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">Manage all the current users of your website. With User Management you can view all the current users, change the roles and permissions as required and much more </p>

                </div>
            </div>
            <div className='mb-5 w-full d-flex'>
                <Link href={route('users.create')} className="btn btn-primary d-flex align-items-center gap-2 w-auto"><i className='ri-add-circle-line fs-18 lh-1'></i>Create New Admin User</Link>
            </div>
            <div className="">
                <div className='mb-3'>
                    <h5 className="fs-5 text-black mb-2">User List</h5>
                    <span className=''>Manage all the users using your website.</span>
                </div>
                <div>
                    <UserTable users={users} can={can} />
                </div>
            </div>

        </AuthenticatedLayout>


    );
}
