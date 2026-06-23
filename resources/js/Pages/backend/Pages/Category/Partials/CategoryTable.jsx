import React, { useState, useEffect } from 'react';
import { Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import PaginationComponent from '@/Components/PaginationComponent';
import { handleError } from '@/Components/HandleToast';

const CategoryTable = ({ categories, links, search, can }) => {

    const [searchTerm, setSearchTerm] = useState(search ?? '');
    const [debounceTimer, setDebounceTimer] = useState(null);

    const handleSearch = (term) => {
        // Clear previous timeout
        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }

        // Set a new timeout
        const timer = setTimeout(() => {
            router.get('/admin/categories', { search: term });
        }, 1000); // 300ms debounce

        setDebounceTimer(timer);
    };

    const handleChange = (e) => {
        setSearchTerm(e.target.value);
        handleSearch(e.target.value);
    };


    return (
        <div className="table-responsive">
            <div className="d-flex justify-content-between mb-3">
                <div>
                    <h5 className="card-title mb-2">Category List</h5>
                    <span className=''>Get all the category data from the list below.</span>
                </div>
                <div className='w-25 pt-2'>
                    <div className="input-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search"
                            value={searchTerm}
                            onChange={handleChange}
                        />
                    </div>
                </div>
            </div>
            <table className="table table-bordered table-responsive table-custom-bg" >
                <thead>
                    <tr>
                        <th scope="col" style={{ width: '5%' }} className='bg-table-head'>SN</th>
                        <th scope="col" style={{ width: '10%' }} className='bg-table-head'>Image</th>
                        <th scope="col" style={{ width: '30%' }} className='bg-table-head'>Name</th>
                        <th scope="col" style={{ width: '15%' }} className='bg-table-head'>No of Sub-Categories</th>
                        <th scope="col" style={{ width: '15%' }} className='bg-table-head'>Status</th>
                        <th scope="col" style={{ width: '20%' }} className='bg-table-head'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {categories.length === 0 ? (
                        <tr>
                            <td colSpan="100%" className="text-center">No Data Available</td>
                        </tr>
                    ) : (
                        <>

                            {
                                categories.map((category, index) => (
                                    <tr key={category.key}>
                                        <th scope="row">{index + 1}</th>
                                        <td>
                                            <div className="avatar"><img src={category.image ? `/images/${category.image}` : '/placeholder/no-image.png'} style={{ width: "36px", height: "36px", objectFit: 'cover' }} alt={category.name} />
                                            </div></td>
                                        <td>{category.name}</td>
                                        <td>{category.sub_category_count}</td>
                                        <td>
                                            <div className="form-check form-switch">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    role="switch"
                                                    id={`flexSwitchCheck${index}`} // Unique ID for each switch
                                                    checked={category.status === 1}
                                                    disabled={can.edit_category === false}
                                                    onChange={() => handleStatusChange(category.key, category.status === 0)}
                                                    aria-checked={category.status === 1}
                                                />
                                            </div>
                                        </td>
                                        <td>
                                            {(can.edit || can.delete) ? (
                                                <>
                                                    {can.edit && (
                                                        <Link href={`/admin/categories/${category.key}/edit`} className="fs-6 btn btn-outline-primary">
                                                            {/* <i className="ri-edit-line" title="Edit"></i>  */}
                                                            Edit
                                                        </Link>
                                                    )}
                                                    {can.delete && (
                                                        <Link
                                                            onClick={() => handleDelete(category.key)}
                                                            className="ms-2 btn btn-outline-danger"
                                                            style={{ cursor: 'pointer' }}
                                                        >
                                                            {/* <i className="ri-delete-bin-line" title="Delete"></i>  */}
                                                            Delete
                                                        </Link>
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
                    )}
                </tbody>
            </table>

            <PaginationComponent links={links} />
        </div>
    );
};

const handleDelete = (id) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this category?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(`/admin/categories/${id}`, {
                preserveState: true,
                onError: (error) => handleError(error)
            });
        }
    });
};

const handleStatusChange = async (categoryKey, newStatus) => {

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
                router.post(route('categories.status', categoryKey), {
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
export default CategoryTable;
