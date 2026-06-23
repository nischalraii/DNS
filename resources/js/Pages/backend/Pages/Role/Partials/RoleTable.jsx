import React from 'react';
import { Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { handleError } from '@/Components/HandleToast';

const RoleTable = ({ roles, can }) => {
    return (
        <div className="table-responsive">
            <div className="d-flex justify-content-between mb-3">
                <div>
                    <h5 className="fs-5 text-black">Role List</h5>
                    <span className=''>Get all the role data from the list below.</span>
                </div>
            </div>
            <table className="table table-bordered table-responsive table-custom-bg" >
                <thead>
                    <tr>
                        <th scope="col" style={{ width: '5%' }} className='bg-table-head'>SN</th>
                        <th scope="col" style={{ width: '10%' }} className='bg-table-head'>Role Slug</th>
                        <th scope="col" style={{ width: '20%' }} className='bg-table-head'>Display Name</th>
                        <th scope="col" style={{ width: '40%' }} className='bg-table-head'>Permissions</th>
                        <th scope="col" style={{ width: '5%' }} className='bg-table-header'>Status</th>
                        <th scope="col" style={{ width: '20%' }} className='bg-table-head'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {roles.length === 0 ? (
                        <tr>
                            <td colSpan="100%" className="text-center">No Data Available</td>
                        </tr>
                    ) : (
                        roles.map((role, index) => (
                            <tr key={role.key}>
                                <th scope="row" >{index + 1}</th>
                                <td>{role.name}</td>
                                <td>{role.display_name}</td>
                                <td>
                                    {role.name === "super_admin" ? (
                                        <span>All Permissions</span>
                                    ) : (

                                        role.permission.length > 0 ? (
                                            role.permission.map((perm, i) => (
                                                <span key={i} className="badge bg-primary me-1 mb-1">
                                                    {perm.display_name}
                                                </span>
                                            ))
                                        ) : (
                                            <span>No Permissions</span>
                                        )
                                    )}
                                </td>
                                <td>
                                    <div className="form-check form-switch">

                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            role="switch"
                                            id={`flexSwitchCheck${index}`} // Unique ID for each switch
                                            checked={role.status === 1}
                                            disabled={can.edit_role === false}
                                            onChange={() => handleStatusChange(role.key, role.status === 0)}
                                            aria-checked={role.status === 1}
                                        />
                                    </div>
                                </td>
                                <td>
                                    {(can.edit_role || can.delete_role) ? (
                                        <>
                                            {can.edit_role && (

                                                <Link href={`/admin/roles/${role.key}/edit`} className="fs-6 btn btn-outline-primary">
                                                    {/* <i className="ri-edit-line" title="Edit" style={{ verticalAlign: 'middle' }}></i>  */}
                                                    Edit
                                                </Link>
                                            )}
                                            {can.delete_role && (

                                                <span
                                                    onClick={() => handleDelete(role.key)}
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
        </div>
    );
};

// Function to handle delete action
const handleDelete = (key) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this role?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(`/admin/roles/${key}`, {
                preserveState: true, // Optionally preserve the state if needed

                onError: (error) => {
                    // Optionally perform actions on error
                    handleError(error)
                }
            });
        }
    });

};


const handleStatusChange = async (roleKey, newStatus) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to change the status?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            try {
                router.post(`/admin/roles/status/${roleKey}`, {
                    _method: 'put',
                    status: newStatus ? 1 : 0,
                }, {
                    preserveScroll: true,
                    preserveState: true,
                });
            } catch (error) {
                handleError(error);
            }
        }
    });
};

export default RoleTable;
