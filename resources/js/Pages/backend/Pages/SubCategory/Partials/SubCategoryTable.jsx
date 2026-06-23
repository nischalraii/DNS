import React from 'react';
import { Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import PaginationComponent from '@/Components/PaginationComponent';
import { handleError } from '@/Components/HandleToast';

const SubCategoryTable = ({ sub_categories, links, can }) => {


    return (
        <div className="table-responsive">
            <table className="table table-bordered table-custom-bg">
                <thead>
                    <tr>
                        <th scope="col" style={{ width: '5%' }} className='bg-table-head'>SN</th>
                        <th scope="col" style={{ width: '20%' }} className='bg-table-head'>Sub-Category Name</th>
                        <th scope="col" style={{ width: '' }} className='bg-table-head'>Category</th>
                        <th scope="col" style={{ width: '25%' }} className='bg-table-head'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {sub_categories.length > 0 ? (
                        <>
                            {sub_categories.map((sub_category, index) => (
                                <tr key={sub_category.key}>
                                    <th scope="row" >{index + 1}</th>
                                    <td>{sub_category.name}</td>
                                    <td>{sub_category?.category?.name}</td>
                                    <td>
                                        {(can.edit || can.delete) ? (
                                            <>
                                                {can.edit && (

                                                    <Link href={`/admin/sub_categories/${sub_category.key}/edit`} className="fs-6 btn btn-outline-primary">
                                                        {/* <i className="ri-edit-line" title="Edit"></i>  */}
                                                        Edit
                                                    </Link>
                                                )}
                                                {can.delete && (
                                                    <span
                                                        onClick={() => handleDelete(sub_category.key)}
                                                        className="ms-2 btn btn-outline-danger"
                                                        style={{ cursor: 'pointer' }}
                                                    >
                                                        {/* <i className="ri-delete-bin-line " title="Delete"></i>  */}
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
                            }
                        </>
                    ) : (
                        <tr>
                            <td colSpan="100%" className="text-center">No Data Available</td>
                        </tr>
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
        text: "Are you sure you want to delete this sub category?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(`/admin/sub_categories/${key}`, {
                preserveState: true, // Optionally preserve the state if needed
                preserveScroll: true,
                onError: () => {
                    // Optionally perform actions on error
                    handleError(error)
                }
            });
        }
    });

};


export default SubCategoryTable;
