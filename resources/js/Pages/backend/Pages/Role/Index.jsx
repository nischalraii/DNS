import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import RoleTable from './Partials/RoleTable';

export default function Index({ roles, can }) {
    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href="#">Configuration</Link></li>
                        <li className="breadcrumb-item active"><Link href={route('admin.settings')}>System Settings</Link></li>
                        <li className="breadcrumb-item active">Role</li>
                    </ol>
                    <h4 className="main-title mb-0">Role Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">Manage all the roles for your website. With Role management user can create a new role, update the existing role & remove any roles. </p>

                </div>
            </div>
            {can.create_role && (

                <div className='mb-5 w-full d-flex'>
                    <Link href="/admin/roles/create" className="btn btn-primary d-flex align-items-center gap-2"><i className='ri-add-circle-line fs-18 lh-1'></i>Create Role</Link>
                </div>
            )}
            <div>
                <RoleTable roles={roles} can={can}/>
            </div>

    
        </AuthenticatedLayout>
    );
}
