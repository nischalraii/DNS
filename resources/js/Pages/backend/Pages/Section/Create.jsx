import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { useForm, Link } from '@inertiajs/react';

export default function Create({ }) {
    const { data, setData, post, errors } = useForm({
        title: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // Create a FormData object for file upload
        const formData = new FormData();
        formData.append('title', data.title);

        post('/admin/sections', formData);
    };

    return (
        <AuthenticatedLayout>
            <div className="container mt-4">
                <div className="d-md-flex align-items-center justify-content-between mb-4">
                    <div className='card-body'>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href="#">CMS</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('sections.index')}>Section</Link></li>
                            <li className="breadcrumb-item active">Create Section</li>
                        </ol>
                        <h4 className="main-title mb-0">Create Section</h4>
                    </div>

                </div>
                <form onSubmit={handleSubmit} encType="multipart/form-data" className="w-50 card card-body card-settings bg-white">

                    <div className='m-4'>
                        <h4 className="main-title mb-0">New Section</h4>
                        <p className="text-secondary mt-1">Use the form below to create a new section for your CMS. </p>

                        <div className='mt-4'>

                            <div className="form-group mb-3">
                                <label htmlFor="title" className='mb-2'>Section Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="title"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                />
                                {errors.title && <div className="text-danger">{errors.title}</div>}
                            </div>

                            <button type="submit" className="btn btn-primary mt-3">Create Section</button>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
