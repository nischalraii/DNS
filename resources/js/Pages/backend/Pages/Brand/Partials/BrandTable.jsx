import React from 'react';
import { Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import PaginationComponent from '@/Components/PaginationComponent';
import { handleError } from '@/Components/HandleToast';

const BrandTable = ({ brands, links, can }) => {
    return (
        <div className="table-responsive">
            <table className="table table-bordered table-custom-bg">
                <thead>
                    <tr>
                        <th scope="col" className='bg-table-head'>SN</th>
                        <th scope="col" className='bg-table-head'>Images</th>
                        <th scope="col" className='bg-table-head'>Name</th>
                        <th scope="col" className='bg-table-head'>Status</th>
                        <th scope="col" className='bg-table-head'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {brands.length === 0 ? (
                        <tr>
                            <td colSpan="100%" className="text-center">No Data Available</td>
                        </tr>
                    ) : (
                        brands.map((brand, index) => (
                            <tr key={brand.key}>
                                <th scope="row" style={{ width: '5%' }}>{index + 1}</th>
                                <td><img src={brand.image?`/images/${brand.image}`:'/placeholder/no-image.png'} style={{ width: "150px", height: "50px", objectFit: 'cover' }} alt={brand.name} /></td>
                                <td>{brand.name}</td>
                                <td>
                                    <div className="form-check form-switch">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            role="switch"
                                            id={`flexSwitchCheck${brand.index}`} // Unique ID for each switch
                                            checked={brand.status === 1}
                                            disabled={can.edit === false}
                                            onChange={() => handleStatusChange(brand.key, brand.status === 0)}
                                        />

                                    </div>
                                </td>
                                <td>
                                    {(can.edit || can.delete) ? (
                                        <>
                                            {can.edit && (

                                                <Link href={`/admin/brands/${brand.key}/edit`} className="fs-6 btn btn-outline-primary">
                                                    {/* <i className="ri-edit-line" title="Edit"></i>  */}
                                                    Edit
                                                </Link>
                                            )}
                                            {can.delete && (
                                                <span
                                                    onClick={() => handleDelete(brand.key)}
                                                    className="ms-2 btn btn-outline-danger"
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    {/* <i className="ri-delete-bin-line" title="Delete"></i>  */}
                                                    Delete
                                                </span>
                                            )}
                                        </>
                                    ) : (
                                        <span>No Actions Available</span>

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
const handleDelete = (id) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this brand?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(`/admin/brands/${id}`, {
                preserveState: true, // Optionally preserve the state if needed
                onError: () => {
                    // Optionally perform actions on error
                    handleError(error);
                }
            });
        }
    });
};

const handleStatusChange = async (key, newStatus) => {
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
                router.post(`/admin/brands/status/${key}`, {
                    _method: 'put',
                    status: newStatus ? 1 : 0,
                }, {
                    preserveScroll: true,
                    preserveState: true,
                    onError: (error) => {
                        handleError(error)
                    }
                });
            } catch (error) {
                // Handle error response
                handleError(error)
            }
        }
    });

};

export default BrandTable;
