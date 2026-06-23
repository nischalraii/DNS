import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import SliderTable from '../Slider/Partials/SliderTable';

export default function Index({ sliders, can }) {
    
    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href='#'>CMS</Link></li>
                        <li className="breadcrumb-item active">Slider</li>
                    </ol>
                    <h4 className="main-title mb-0">Slider Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">WIth Slider management you can manage all the CMS sliders. With Slider Management use can Create, Update, Edit and Delete the CMS Slider. </p>
                </div>
            </div>

            {can.create && (
                <div className='mb-5 w-full d-flex'>
                    <Link href="/admin/sliders/create" className="btn btn-primary d-flex align-items-center gap-2"><i className='ri-add-circle-line fs-18 lh-1'></i>Create Slider</Link>
                </div>

            )}
            <div >
                <div className="mb-3">
                    <h5 className="fs-5 text-black mb-2">Slider List</h5>
                    <span className=''>Get all the slider data from the list below.</span>
                </div>
                <div>
                    <SliderTable sliders={sliders} can={can}/>
                </div>

            </div>
        </AuthenticatedLayout>


    );
}
