import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Index({ }) {
    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active">
                            <Link href='#'>CMS</Link>
                        </li>
                        <li className="breadcrumb-item active">
                            Banners
                        </li>
                    </ol>
                    <h4 className="main-title mb-0">Banner Management</h4>
                </div>
            </div>
            <div className='row g-3 mt-4'>
                {/* <div className="col-6 col-xl-4">
                    <div className="card card-one shadow-md border">
                        <div className="card-body px-4 py-4">
                            <div className='text-primary' style={{ fontSize: '3rem' }}><i className="ri-shopping-bag-3-line"></i></div>
                            <label className="fs-5 text-black fs-5 fw-medium mb-1">Header Banner</label>
                            <small><span className="d-inline-flex fs-6">Use this banner to manage your header and advertisements.</span></small>
                            <div>
                                <Link><button className='btn btn-primary mt-3'>Manage Header Banner</button></Link>
                            </div>
                        </div>
                    </div>
                </div> */}

                <div className="col-6 col-xl-4">
                    <div className="card card-one shadow-md border">
                        <div className="card-body px-4 py-4">
                            <div className='text-primary' style={{ fontSize: '3rem' }}><i className="ri-shopping-bag-3-line"></i></div>
                            <label className="fs-5 text-black fs-5 fw-medium mb-1">Advertisement Banner</label>
                            <small><span className="d-inline-flex fs-6">Use this banner to manage and show your advertisements.</span></small>
                            <div>
                                <Link href={route('advertisement_banners.index')}><button className='btn btn-primary mt-3'>Manage Advertisement Banner</button></Link>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="col-6 col-xl-4">
                    <div className="card card-one shadow-md border">
                        <div className="card-body px-4 py-4">
                            <div className='text-primary' style={{ fontSize: '3rem' }}><i className="ri-shopping-bag-3-line"></i></div>
                            <label className="fs-5 text-black fs-5 fw-medium mb-1">Promotion Banner</label>
                            <small><span className="d-inline-flex fs-6">Use this banner to promote and show your specific products.</span></small>
                            <div>
                                <Link href={route('promotion_banners.index')}><button className='btn btn-primary mt-3'>Manage Promotion Banner</button></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-6 col-xl-4">
                    <div className="card card-one shadow-md border">
                        <div className="card-body px-4 py-4">
                            <div className='text-primary' style={{ fontSize: '3rem' }}><i className="ri-shopping-bag-3-line"></i></div>
                            <label className="fs-5 text-black fs-5 fw-medium mb-1">Collection Banner</label>
                            <small><span className="d-inline-flex fs-6">Use this banner to manage and show your products collection.</span></small>
                            <div>
                                <Link><button className='btn btn-primary mt-3'>Manage Collection Banner</button></Link>
                            </div>
                        </div>
                    </div>
                </div>



            </div>
        </AuthenticatedLayout>
    );
}
