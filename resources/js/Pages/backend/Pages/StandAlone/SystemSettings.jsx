import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';

export default function SystemSettings({ role_count, permission_count, user_count, customer_count }) {
    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active">
                            <Link href='/dashboard'>Dashboard</Link>
                        </li>
                    </ol>
                    <h4 className="main-title mb-0">Welcome to System Settings</h4>
                </div>
            </div>

            <div className='w-100 mx-auto'>
                <div className='row mx-auto'>
                    <div className="col-3 col-xl-3 mb-3 " >
                        <Link href={route('users.index')}>
                            <div className="card card-one text-center py-4 shadow-md bg-white border">
                                <div className="card-body">
                                    <label className="fs-4 text-black fw-semibold mb-1">User</label>
                                    <div className='mx-auto' style={{ width: "fit-content" }}>
                                        <h3 className="fs-4 text-black mb-1 text-center">
                                            <i className="ri-shopping-bag-3-line text-primary" style={{ verticalAlign:'middle' }}></i> {user_count}
                                        </h3>
                                    </div>
                                    {/* <small>
                                        <span className="d-inline-flex text-danger">
                                            0.7% <i className="ri-arrow-down-line"></i>
                                        </span> than last week
                                    </small> */}
                                </div>
                            </div>
                        </Link>
                    </div>

                    <div className="col-3 col-xl-3 mb-3" >
                        <Link >
                            <div className="card card-one text-center py-4 shadow-md bg-white border">
                                <div className="card-body">
                                    <label className=" fs-4 text-black fw-semibold mb-1">Customer</label>
                                    <div className='mx-auto' style={{ width: "fit-content" }}>
                                        <h3 className="fs-4 text-black mb-1 text-center">
                                            <i className="ri-shopping-bag-3-line text-primary" style={{ verticalAlign:'middle' }}></i> {customer_count}
                                        </h3>
                                    </div>
                                    {/* <small>
                                        <span className="d-inline-flex text-danger">
                                            0.7% <i className="ri-arrow-down-line"></i>
                                        </span> than last week
                                    </small> */}
                                </div>
                            </div>
                        </Link>
                    </div>

                    <div className="col-3 col-xl-3 mb-3" >
                        <Link href={route('roles.index')}>
                            <div className="card card-one text-center py-4 shadow-md bg-white border">
                                <div className="card-body">
                                    <label className="fs-4 text-black fw-semibold mb-1">Roles</label>
                                    <div className='mx-auto' style={{ width: "fit-content" }}>
                                        <h3 className="fs-4 text-black mb-1 text-center">
                                            <i className="ri-shopping-bag-3-line text-primary" style={{ verticalAlign:'middle' }}></i> {role_count}
                                        </h3>
                                    </div>
                                    {/* <small>
                                        <span className="d-inline-flex text-danger">
                                            0.7% <i className="ri-arrow-down-line"></i>
                                        </span> than last week
                                    </small> */}
                                </div>
                            </div>
                        </Link>
                    </div>

                    <div className="col-3 col-xl-3 mb-3">
                        <Link href={route('permissions.index')}>
                            <div className="card card-one text-center py-4 shadow-md bg-white border">
                                <div className="card-body">
                                    <label className="fs-4 text-black fw-semibold mb-1">Permissions</label>
                                    <div className='mx-auto' style={{ width: "fit-content" }}>

                                        <h3 className="fs-4 text-black mb-1">
                                            <i className="ri-shopping-bag-3-line text-primary"style={{ verticalAlign:'middle' }}></i> {permission_count}
                                        </h3>
                                    </div>

                                    {/* <small>
                                        <span className="d-inline-flex text-danger">
                                            0.7% <i className="ri-arrow-down-line"></i>
                                            </span> than last week
                                    </small> */}
                                </div>
                            </div>
                        </Link>
                    </div>

                    {/* <div className="col-4 col-xl-4 mb-3" >
                        <Link href={route('order_statuses.index')}>
                            <div className="card card-one text-center py-4 shadow-md">
                                <div className="card-body">
                                    <label className="fs-4 text-black fw-semibold mb-1">Order Status</label>
                                    <div className='mx-auto' style={{ width: "fit-content" }}>
                                        <h3 className="fs-4 text-black mb-1">
                                            <i className="ri-shopping-bag-3-line"></i> {order_status_count}
                                        </h3>
                                    </div>
                                    <small>
                                        <span className="d-inline-flex text-danger">
                                            0.7% <i className="ri-arrow-down-line"></i>
                                        </span> than last week
                                    </small>
                                </div>
                            </div>
                        </Link>
                    </div> */}
                    
                    <div className="col-3 col-xl-3 mb-3" >
                        <Link href={route('contact-info.index')}>
                            <div className="card card-one text-center py-4 shadow-md bg-white border">
                                <div className="card-body">
                                    <label className="fs-4 text-black fw-semibold mb-1">Contact Info</label>
                                    <div className='mx-auto' style={{ width: "fit-content" }}>
                                        <h3 className="fs-4 text-black mb-1">
                                            <i className="ri-shopping-bag-3-line text-primary" style={{ verticalAlign:'middle' }}></i>
                                        </h3>
                                    </div>
                                    {/* <small>
                                        <span className="d-inline-flex text-danger">
                                            0.7% <i className="ri-arrow-down-line"></i>
                                        </span> than last week
                                    </small> */}
                                </div>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>

        </AuthenticatedLayout>
    );
}
