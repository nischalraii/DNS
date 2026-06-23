import AuthenticatedLayout from "@/Layouts/backend/AuthenticatedLayout"
import Footer from "@/Layouts/backend/Footer"
import { Link } from "@inertiajs/react"


export default function Dashboard() {
    return (
        <>
            <AuthenticatedLayout>
                <div className="d-md-flex align-items-center justify-content-between mb-4">
                    <div>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active">
                                <Link href='/admin'>Home</Link>
                            </li>
                            <li className="breadcrumb-item active">
                                Component
                            </li>
                        </ol>
                        <h4 className="main-title mb-0">Welcome to Component</h4>
                    </div>
                </div>
                <div className='row g-3 mt-4'>
                    <div className="col-6 col-xl-4 ">
                        <div className="card card-one shadow-md bg-white border">
                            <div className="card-body px-4 py-4">
                                <div className='text-primary' style={{ fontSize: '3rem' }}><i className="ri-shopping-bag-3-line"></i></div>
                                <label className="fs-5 text-black fs-5 fw-medium mb-1">Category</label>
                                <small><span className="d-inline-flex fs-6">Use this component to create category for your product.</span></small>
                                <div>
                                    <Link href={route('categories.index')}><button className='btn btn-primary mt-3'>Configure Category</button></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-xl-4 ">
                        <div className="card card-one shadow-md bg-white border">
                            <div className="card-body px-4 py-4">
                                <div className='text-primary' style={{ fontSize: '3rem' }}><i className="ri-shopping-bag-3-line"></i></div>
                                <label className="fs-5 text-black fs-5 fw-medium mb-1">Sub-Category</label>
                                <small><span className="d-inline-flex fs-6">Use this component to create sub-category for your product.</span></small>
                                <div>
                                    <Link href={route('sub_categories.index')}><button className='btn btn-primary mt-3'>Configure Sub-Category</button></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-6 col-xl-4 ">
                        <div className="card card-one shadow-md bg-white border">
                            <div className="card-body px-4 py-4">
                                <div className='text-primary' style={{ fontSize: '3rem' }}><i className="ri-shopping-bag-3-line"></i></div>
                                <label className="fs-5 text-black fs-5 fw-medium mb-1">Brand</label>
                                <small><span className="d-inline-flex fs-6">Use this component to create brand for your product.</span></small>
                                <div>
                                    <Link href={route('brands.index')}><button className='btn btn-primary mt-3'>Configure Brand</button></Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* <div className="col-6 col-xl-4">
                    <div className="card card-one">
                        <div className="card-body">
                            <label className="fs-5 text-black fs-sm fw-medium mb-1">Cancelled Orders</label>
                            <h3 className="card-value mb-1"><i className="ri-shopping-bag-3-line"></i> 8,327</h3>
                            <small><span className="d-inline-flex text-danger">0.7% <i className="ri-arrow-down-line"></i></span> than last week</small>
                        </div>
                    </div>
                </div> */}
                </div>
            </AuthenticatedLayout>
        </>
    )
}