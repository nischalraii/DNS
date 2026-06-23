import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Link, useForm } from '@inertiajs/react';

export default function Edit({ permission }) {
    const { data, setData, put, errors } = useForm({
        name: permission.name,
        display_name: permission.display_name,
        description: permission.description,
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // Create a FormData object for file upload (if needed in the future)
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('display_name', data.display_name);
        formData.append('description', data.description);

        put(`/admin/permissions/${permission.key}`, formData);
    };

    return (
        <AuthenticatedLayout>
            <div className="container mt-4">
                <div className="d-md-flex align-items-center justify-content-between mb-4">
                    <div className='card-body'>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href="#">Configuration</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('admin.settings')}>System Settings</Link></li>
                            <li className="breadcrumb-item active"><Link hred={route('permissions.index')}>Permission</Link></li>
                            <li className="breadcrumb-item active">Edit</li>

                        </ol>
                        <h4 className="main-title mb-0">Edit Permission</h4>
                    </div>

                </div>
                <form onSubmit={handleSubmit} className="w-50 card card-body card-settings bg-white">
                    <div className='m-4'>
                        <h4 className="main-title mb-0">Edit Permission</h4>
                        <p className="text-secondary mt-1">Use the form below to update the permissions of your website. </p>

                        <div className='mt-4'>
                            <div className="form-group mb-3">
                                <label htmlFor="name">Permission Slug</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="name"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    disabled
                                />
                                {errors.name && <div className="text-danger">{errors.name}</div>}
                            </div>

                            <div className="form-group mb-3">
                                <label htmlFor="display_name">Display Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="display_name"
                                    value={data.display_name}
                                    onChange={e => setData('display_name', e.target.value)}
                                />
                                {errors.display_name && <div className="text-danger">{errors.display_name}</div>}
                            </div>

                            <div className="form-group mb-3">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    className="form-control"
                                    id="description"
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                />
                                {errors.description && <div className="text-danger">{errors.description}</div>}
                            </div>

                            <button type="submit" className="btn btn-primary">Update Permission</button>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
