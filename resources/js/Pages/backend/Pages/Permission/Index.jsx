import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Link } from '@inertiajs/react';
import PermissionTable from './Partials/PermissionTable';

export default function Index({ permissions, can }) {
    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href="#">Configuration</Link></li>
                        <li className="breadcrumb-item active"><Link href={route('admin.settings')}>System Settings</Link></li>
                        <li className="breadcrumb-item active">Permission</li>
                    </ol>
                    <h4 className="main-title mb-0">Permission Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">Manage all the permissions for your website. With Permission management user can create a new permission, update the existing permission & remove any permission. </p>
                </div>
            </div>
            {/* {can.create_permission && (
                <div className='mb-5 w-full d-flex'>
                    <Link href="/admin/permissions/create" className="btn btn-primary d-flex align-items-center gap-2">
                        <i className='ri-add-circle-line fs-18 lh-1'></i>Create Permission
                    </Link>
                </div>
            )} */}

            <div>
                <PermissionTable permissions={permissions.data} links={permissions.links} can={can} />
            </div>

        </AuthenticatedLayout>
    );
}
