import PaginationComponent from '@/Components/PaginationComponent';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Link } from '@inertiajs/react';

import BackVoucherComp from './Partials/BackVoucherComp';
import BackVoucherCreateComp from './Partials/BackVoucherCreateComp';

export default function Index({ vouchers, links }) {

    console.log(vouchers);



    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href={route('admin.dashboard')} className='text-primary'>Home</Link></li>
                        <li className="breadcrumb-item active"><Link href='/admin/products' className='text-primary'>Products</Link></li>
                        <li className="breadcrumb-item">Vouchers</li>
                    </ol>
                    <h4 className="main-title mb-0">Voucher Reviews</h4>
                    <p className="text-secondary mt-3">With Voucher Management user can view all the available vouchers along with their details. </p>
                </div>
            </div>

            <div className='my-4'>
                <h5 className="fs-5 text-black">Voucher List</h5>
                <span className=''>Get all the voucher data from the list below.</span>
            </div>

            <div className='grid grid-cols-3 gap-8'>
                {vouchers.length > 0 && vouchers.map((item, index) => {
                    return (
                        <div key={index}>
                            <BackVoucherComp voucher={item} />
                        </div>
                    )
                })}
                <BackVoucherCreateComp />
            </div>
            <div className='mt-8'>
                <PaginationComponent links={links} />
            </div>


        </AuthenticatedLayout>

    );
}
