import React from 'react';
import { Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import PaginationComponent from '@/Components/PaginationComponent';
import { handleError } from '@/Components/HandleToast';



const SectionTable = ({ sections, can , links}) => {

    

    return (
        <div className="table-responsive">
            <table className="table table-bordered table-responsive table-custom-bg">
                <thead>
                    <tr>
                        <th scope="col" style={{ width: '5%' }} className='bg-table-head'>SN</th>
                        <th scope="col" style={{  }} className='bg-table-head'>Title</th>
                        <th scope="col" style={{ }} className='bg-table-head'>Count</th>
                        <th scope="col" style={{  }} className='bg-table-head'>Status</th>
                        <th scope="col" style={{ }} className='bg-table-head'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {sections.map((section, index) => (
                        <tr key={section.id}>
                            <th scope="row" style={{ width: '5%' }}>{index + 1}</th>
                            <td>{section.title}</td>
                            <td>{section.products_count?? 0}</td>
                            <td><div className="form-check form-switch">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    id={`flexSwitchCheck${section.id}`} // Unique ID for each switch
                                    checked={section.status === 1}
                                    onChange={() => handleStatusChange(section.id, section.status === 0)}
                                    disabled={(section.id === 1 || section.id === 2 || can.edit_section === false)}
                                />
                                <label className="form-check-label" htmlFor={`flexSwitchCheck${section.id}`}>
                                    {section.status === 1 ? "Active" : "Inactive"}
                                </label>
                            </div></td>
                            <td>
                                {(can.edit || can.delete) ? (
                                    <>
                                        {can.edit && (

                                            <Link href={`/admin/sections/${section.id}/edit`} className="fs-6 btn btn-outline-primary">
                                                {/* <i className="ri-edit-line" title="Edit" style={{ verticalAlign: 'middle' }}></i>  */}
                                                Edit
                                            </Link>
                                        )}
                                        {can.delete && (
                                            <span
                                                onClick={() => handleDelete(section.id)}
                                                className="ms-2 btn btn-outline-danger"
                                                style={{ cursor: 'pointer' }}
                                            >
                                                {/* <i className="ri-delete-bin-line" title="Delete" style={{ verticalAlign: 'middle' }}></i>  */}
                                                Delete
                                            </span>

                                        )}
                                    </>
                                ) : (
                                    <span>No Actions Available</span>

                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <PaginationComponent links={links} />
        </div>

    );
};

// Function to handle delete action

const handleDelete = (id) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this section?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(`/admin/sections/${id}`, {
                preserveState: true, // Optionally preserve the state if needed
                onError: (error) => {
                    // Optionally perform actions on error
                    handleError(error);
                }
            });
        }
    });
};


const handleStatusChange = async (id, newStatus) => {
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
                router.post(`/admin/sections/status/${id}`, {
                    _method: 'put',
                    status: newStatus ? 1 : 0,
                });
                // Display success toast
                toast.success('Status updated successfully!');
            } catch (error) {
                // Handle error response
                const message = error.response?.data?.message || 'An error occurred while updating the status.';
                toast.error(error); // Display error toast
            }
        }
    });
};


export default SectionTable;
