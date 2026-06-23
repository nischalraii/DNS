import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { useForm, Link } from '@inertiajs/react';
import { useState } from 'react';
import { useEffect } from 'react';
 
export default function Create({ permissions }) {
    console.log(permissions);
 
    const { data, setData, post, errors } = useForm({
        name: '',
        display_name: '',
        description: '', // Use correct spelling here
        permissions: ''
    });
 
    const [searchTerm, setSearchTerm] = useState(''); // State to manage search term
 
 
    const handleSubmit = (e) => {
        e.preventDefault();
 
        // Create a FormData object for file upload (if needed in the future)
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('display_name', data.display_name);
        formData.append('description', data.description); // Use correct spelling here
 
        post('/admin/roles', formData, {
            headers: {
                'Content-Type': 'multipart/form-data', // Ensure it's sent as form data
            }
        });
    };
 
    const handlePermissionChange = (permKey) => {
        // Toggle permission selection
        const newPermissions = data?.permissions.includes(permKey)
            ? data?.permissions.filter(key => key !== permKey)
            : [...data?.permissions, permKey];
 
        setData('permissions', newPermissions);
    };
 
    // Filter permissions based on the search term
    const filteredPermissions = permissions.filter(perm =>
        perm.display_name.toLowerCase().includes(searchTerm.toLowerCase())
    );
 
    useEffect(() => {
        if (data.display_name) {
            const formattedName = data.display_name
                .toLowerCase()
                .replace(/[\s\-]/g, "_"); // Replace spaces and dashes with underscores
            setData("name", formattedName);
        }
    }, [data.display_name]);
 
    return (
        <AuthenticatedLayout>
            <div className="container mt-4">
                <div className="d-md-flex align-items-center justify-content-between mb-4">
                    <div className='card-body'>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href="#">Configuration</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('admin.settings')}>System Settings</Link></li>
                            <li className="breadcrumb-item active"><Link hred={route('roles.index')}>Role</Link></li>
                            <li className="breadcrumb-item active">Create</li>
 
                        </ol>
                        <h4 className="main-title mb-0">Create Role</h4>
                    </div>
 
                </div>
                <div className='flex gap-4' >
                    <form onSubmit={handleSubmit} className="md:w-50 card card-body card-settings bg-white">
                        <div className='m-4'>
                            <h4 className="main-title mb-0">New Role</h4>
                            <p className="text-secondary mt-1">Use the form below to create a new role for your website. </p>
 
                            <div className='mt-4'>
                                <div className="form-group mb-3">
                                    <label htmlFor="name">Role Slug</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="name"
                                        value={data.name}
                                        // onChange={e => setData('name', e.target.value)}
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
                                        onChange={e => setData('description', e.target.value)} // Use correct spelling here
                                    />
                                    {errors.description && <div className="text-danger">{errors.description}</div>}
                                </div>
 
                                <button type="submit" className="btn btn-primary">Create Role</button>
                            </div>
                        </div>
                    </form>
                    <div className='col-lg-6 col-md-12 card card-body card-settings bg-white'>
                        <div className="form-group mb-3">
                            <label htmlFor="permissions" className='mb-1 text-2xl text-black'>Permissions</label>
                            <input
                                type="text"
                                className="form-control mb-2"
                                placeholder="Filter permissions..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>
 
                        {/* Display checked permissions at the top */}
                        <div className="mb-2">
                            <strong>Selected Permissions:</strong>
                            <div>
                                {data.permissions.length > 0 && data.permissions.map(permKey => {
                                    const permission = permissions.find(p => p.key === permKey);
                                    return permission ? (
                                        <span key={permKey} className="badge bg-primary mb-1 pb-1 me-1">{permission.display_name}</span>
                                    ) : null;
                                })}
                            </div>
                        </div>
 
                        <div
                            className="scrollbar h-auto"
                            style={{
                                maxHeight: 'calc(100vh - 450px)', // Adjust this value as needed
                                overflowY: 'auto',
                                border: '1px solid #ccc',
                                padding: '10px',
                                borderRadius: '5px',
                                display: 'flex',
                                flexWrap: 'wrap', // Ensures items wrap to the next line
                                gap: '10px' // Adds space between items
                            }}
                        >
 
                            {filteredPermissions.length > 0 ? (
                                filteredPermissions.map(perm => (
                                    <div className="form-check" key={perm.key} style={{ flex: '0 0 48%' }}>
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            id={`perm-${perm.key}`}
                                            checked={data.permissions.includes(perm.key)}
                                            onChange={() => handlePermissionChange(perm.key)}
                                            disabled={data.name === "super_admin"}
                                        />
                                        <label className="form-check-label" htmlFor={`perm-${perm.key}`}>
                                            {perm.display_name}
                                        </label>
                                    </div>
                                ))
                            ) : (
                                <div className="d-flex justify-content-center w-100">No such permission found</div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}