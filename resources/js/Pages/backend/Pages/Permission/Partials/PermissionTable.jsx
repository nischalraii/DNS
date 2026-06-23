import React from 'react';
import { Link, router } from '@inertiajs/react';
import PaginationComponent from '@/Components/PaginationComponent';
import Swal from 'sweetalert2';
import { handleError } from '@/Components/HandleToast';

const PermissionTable = ({ permissions, links, can }) => {
    return (
        <div className="table-responsive">
            <div className="d-flex justify-content-between mb-3">
                <div>
                    <h5 className="fs-5 text-black">Permission List</h5>
                    <span className=''>Get all the permission data from the list below.</span>
                </div>
            </div>
            <table className="table table-bordered table-responsive table-custom-bg" >
                <thead>
                    <tr>
                        <th scope="col" className='bg-table-head'>SN</th>
                        <th scope="col" className='bg-table-head'>Permission Slug</th>
                        <th scope="col" className='bg-table-head'>Display Name</th>
                        <th scope="col" className='bg-table-head'>Description</th>
                        <th scope="col" className='bg-table-head'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {permissions.length === 0 ? (
                        <tr>
                            <td colSpan="100%" className="text-center">No Data Available</td>
                        </tr>
                    ) : (
                        permissions.map((permission, index) => (
                            <tr key={permission.key}>
                                <th scope="row" style={{ width: '5%' }}>{index + 1}</th>
                                <td>{permission.name}</td>
                                <td>{permission.display_name}</td>
                                <td>{permission.description}</td>
                                <td>
                                    {(can.edit_permission || can.delete_permission) ? (
                                        <>
                                            {can.edit_permission && (

                                                <Link href={`/admin/permissions/${permission.key}/edit`} className="fs-6 btn btn-outline-primary">
                                                    {/* <i className="ri-edit-line" title="Edit" style={{ verticalAlign: 'middle' }}></i>  */}
                                                    Edit
                                                </Link>
                                            )}
                                            {can.delete_permission && (
                                                <span
                                                    onClick={() => handleDelete(permission.key)}
                                                    className="ms-2 btn btn-outline-danger"
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    {/* <i className="ri-delete-bin-line" title="Delete" style={{ verticalAlign: 'middle' }}></i>  */}
                                                    Delete
                                                </span>
                                            )}
                                        </>
                                    ) : (
                                        <div>No Actions Available</div>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            <PaginationComponent links={links} />
        </div>
    );
};

// Function to handle delete action
const handleDelete = (key) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this permission?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(route('permissions.destroy',key), {
                preserveState: true,
                onError: (error) => {
                    handleError(error)
                }
            });
        }
    });
};

export default PermissionTable;
