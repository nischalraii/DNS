import {  Link } from '@inertiajs/react';
import OrderTable from '../Order/Partials/OrderTable';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';

export default function Index({ products, links, pending_count, shipping_count, returned_count, cancelled_count, orders, can }) {
    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active">
                            <Link href='/dashboard' className='text-primary'>Home</Link>
                        </li>
                        <li className="breadcrumb-item active">
                            Dashboard
                        </li>
                    </ol>
                    <h4 className="main-title mb-0">Welcome to Dashboard</h4>
                </div>
            </div>
            <div className='row g-3'>
                <div className="col-6 col-xl-3">
                    <div className="card card-one shadow">
                        <Link href={route('orders.index', { show: "Pending" })}>
                            <div className="card-body">
                                <div className="fs-5 text-black fs-5 fw-medium mb-1">Pending Orders</div>
                                <h2 className="card-value fs-4 mt-2"><i className="ri-shopping-bag-3-line"></i> {pending_count}</h2>
                            </div>
                        </Link>
                    </div>
                </div>
                <div className="col-6 col-xl-3">
                    <Link href={route('orders.index', { show: "In Transit" })}>
                        <div className="card card-one shadow">

                            <div className="card-body">
                                <div className="fs-5 text-black fs-5 fw-medium mb-1">In Transit</div>
                                <h2 className="card-value fs-4 mt-2"><i className="ri-shopping-bag-3-line"></i> {shipping_count}</h2>
                            </div>
                        </div>
                    </Link>
                </div>
                <div className="col-6 col-xl-3">
                    <div className="card card-one shadow">
                        <Link href={route('orders.index', { show: "Returned" })}>

                            <div className="card-body">
                                <div className="fs-5 text-black fs-5 fw-medium mb-1">Returned Orders</div>
                                <h2 className="card-value fs-4 mt-2"><i className="ri-shopping-bag-3-line"></i> {returned_count}</h2>
                            </div>
                        </Link>
                    </div>
                </div>
                <div className="col-6 col-xl-3">
                    <div className="card card-one shadow">
                        <Link href={route('orders.index', { show: "Cancelled" })}>

                            <div className="card-body">
                                <div className="fs-5 text-black fs-5 fw-medium mb-1">Cancelled Orders</div>
                                <h2 className="card-value fs-4 mt-2"><i className="ri-shopping-bag-3-line"></i> {cancelled_count}</h2>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
            <div className='mt-5'>
                <div className='mb-3 d-flex justify-content-between '>
                    <h5 className="fs-4 text-black mb-2">Recent Orders</h5>

                    <Link href={route('orders.index')} className='btn btn-outline-primary'>Show All</Link>
                </div>
                <OrderTable orders={orders.data} links={orders.links} can={can} />
            </div>
        </AuthenticatedLayout>
    );
}
