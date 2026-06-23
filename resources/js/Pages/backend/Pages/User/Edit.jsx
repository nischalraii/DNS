import { Link, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { handleError } from '@/Components/HandleToast';
 
export default function Edit({ user, roles, user_roles }) {
    const { data, setData, put, errors } = useForm({
        name: user.name ?? user.full_name,
        email: user.email,
        roles: user_roles.map(role => role.key), // Initialize with selected user roles
    });
 
    const handleRoleChange = (roleKey) => {
        // Toggle the role in the roles array
        setData('roles', data.roles.includes(roleKey)
            ? data.roles.filter(role => role !== roleKey) // Remove role if already selected
            : [...data.roles, roleKey] // Add role if not selected
        );
    };
 
    const handleSubmit = (e) => {
        e.preventDefault();
 
        // Prepare the form data
        const formData = new FormData();
        formData.append('_method', "PUT");
        formData.append('name', data.name);
        formData.append('email', data.email);
        formData.append('roles', JSON.stringify(data.roles)); // Send roles as a JSON string
 
        // Submit the form
        router.post(route('users.update',user.key),formData,{
            onError:(error)=>{
                handleError(error);
            }
        });
    };
 
    return (
        <AuthenticatedLayout>
            <div className="container mt-4 ">
                <div className="d-md-flex align-items-center justify-content-between mb-4">
                    <div className='card-body'>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href={route('admin.dashboard')}>Home</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('admin.components')}>Component</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('categories.index')}>Category</Link></li>
                            <li className="breadcrumb-item active">Edit Category</li>
                        </ol>
                        <h4 className="main-title mb-0">Edit Category</h4>
                    </div>
 
                </div>
 
                <form onSubmit={handleSubmit} encType="multipart/form-data" className="w-50 card card-body card-settings bg-white">
                    <div className='m-4'>
                        <h4 className="main-title mb-0">Edit User</h4>
                        <p className="text-secondary mt-1">User the form below to edit User.</p>
 
                        <div className='mt-4'>
 
                            <div className="col-md-12 mb-3">
                                <div className="form-group mb-3">
                                    <label htmlFor="name" className="mb-1">User Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="name"
                                        value={data.name}
                                        onChange={e => setData('name',e.target.value)}
                                    />
                                    {errors.name && <div className="text-danger">{errors.name}</div>}
                                </div>
                            </div>
 
                            <div className="col-md-12 mb-3">
                                <div className="form-group mb-3">
                                    <label htmlFor="email" className="mb-1">Email</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        id="email"
                                        value={data.email}
                                        onChange= {e=>setData('email',e.target.value)}
                                    />
                                    {errors.name && <div className="text-danger">{errors.name}</div>}
                                </div>
                            </div>
 
                           
 
                            <div className="col-lg-6 col-md-12 mb-3">
                                <label htmlFor="roles" className="mb-1">Roles</label>
                                <div className="form-group mb-3">
                                    {roles && roles.map((role, index) => (
                                        <div key={index} className="form-check ms-4 mb-2">
                                            <input
                                                type="checkbox"
                                                name="roles"
                                                id={role.name}
                                                className="form-check-input fs-5"
                                                value={role.key}
                                                checked={data.roles.includes(role.key)} // Check if the role is selected
                                                onChange={() => handleRoleChange(role.key)} // Toggle role selection
                                                style={{ verticalAlign: 'middle' }}
                                            />
                                            <label htmlFor={role.name} className="form-check-label mt-1" style={{ verticalAlign: 'middle' }}>
                                                {role.display_name}
                                            </label>
                                        </div>
                                    ))}
                                    {errors.roles && <div className="text-danger">{errors.roles}</div>}
                                </div>
                            </div>
 
 
                            <div className="col-12 text-right mt-3 d-flex justify-content-end">
                                <button type="submit" className="btn btn-primary w-auto">Update Role</button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}