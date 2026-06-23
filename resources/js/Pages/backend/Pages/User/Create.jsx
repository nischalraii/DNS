import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { handleError } from '@/Components/HandleToast';

export default function Create({ roles }) {
    const { data, setData, put, errors } = useForm({
        name: "",
        email: "",
        password: "",
        confirm_password: "",
        roles: [],
    });


    const handleRoleChange = (event) => {
        const { value, checked } = event.target;


        let temp = data.roles;
        
        if(checked){
            temp.push(value);
        }else{
            temp = temp.filter((role)=>role!==value);
        }
        setData('roles',temp)        

    };


    const handleSubmit = (e) => {
        e.preventDefault();

        // Prepare the form data
        const formData = new FormData;

        formData.append('name', data.name);
        formData.append('email', data.email);
        formData.append('password', data.password);
        formData.append('password_confirmation', data.confirm_password);
        formData.append('roles', data.roles);


        // Submit the form
        router.post(route('users.register'), formData, {
            onError: (error) => {
                handleError(error)
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <div className="mt-4">
                <div className="container mt-4 ">
                    <div className="d-md-flex align-items-center justify-content-between mb-4">
                        <div className='card-body'>
                            <ol className="breadcrumb fs-sm mb-1">
                                <li className="breadcrumb-item active"><Link href={route('admin.dashboard')}>Home</Link></li>
                                <li className="breadcrumb-item active"><Link href={route('admin.components')}>Component</Link></li>
                                <li className="breadcrumb-item active"><Link href={route('categories.index')}>Category</Link></li>
                                <li className="breadcrumb-item active">New Category</li>
                            </ol>
                            <h4 className="main-title mb-0">Create User</h4>
                        </div>

                    </div>
                    <form onSubmit={(e) => handleSubmit(e)} encType="multipart/form-data" className="w-full 2xl:w-1/2 card card-body card-settings bg-white">
                        <div className='m-4'>
                            <h4 className="main-title mb-0">New Admin User</h4>
                            <p className="text-secondary mt-1">Use the form below to create a new admin user. </p>

                            <div className='mt-4'>
                                <div className="  mb-3">
                                    <div className="form-group mb-3">
                                        <label htmlFor="name" className="mb-1">Full Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="name"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                        />
                                        {errors.name && <div className="text-danger">{errors.name}</div>}
                                    </div>
                                </div>

                                <div className=" mb-3">
                                    <div className="form-group mb-3">
                                        <label htmlFor="email" className="mb-1">Email</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}

                                        />
                                        {errors.name && <div className="text-danger">{errors.name}</div>}
                                    </div>
                                </div>

                                <div className='flex gap-4'>
                                    <div className="mb-3 w-full">
                                        <label htmlFor="email" className="mb-1">Password</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="email"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}

                                        />
                                        {errors.password && <div className="text-danger">{errors.password}</div>}
                                    </div>
                                    <div className="w-full mb-3">
                                        <label htmlFor="email" className="mb-1">Confirm Password</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            id="email"
                                            value={data.confirm_password}
                                            onChange={(e) => setData('confirm_password', e.target.value)}

                                        />
                                        {errors.confirm_password && <div className="text-danger">{errors.confirm_password}</div>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="" className="fs-4 mb-2">Assign Roles</label>
                                    {roles.map((role, index) => (
                                        <div key={index}>
                                            <input
                                                type="checkbox"
                                                name={role.display_name}
                                                id={`role-${index}`}
                                                value={role.key}
                                                className="rounded"
                                                onChange={e => handleRoleChange(e)}
                                            />
                                            <span className="ms-2">{role.display_name}</span>
                                        </div>
                                    ))}
                                </div>



                                <div className="col-12 text-right mt-3 d-flex justify-content-end">
                                    <button type="submit" className="btn btn-primary w-auto">Create User</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
