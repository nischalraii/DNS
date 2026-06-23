import React, { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import PaginationComponent from '@/Components/PaginationComponent';
import Swal from 'sweetalert2';
import { handleError } from '@/Components/HandleToast';

const ProductTable = ({ products, links, search, can }) => {

    const [searchTerm, setSearchTerm] = useState(search ?? '');
    const [debounceTimer, setDebounceTimer] = useState(null);

    const handleSearch = (term) => {
        // Clear previous timeout
        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }

        // Set a new timeout
        const timer = setTimeout(() => {
            router.get('/admin/products', { search: term });
        }, 1000); // 300ms debounce

        setDebounceTimer(timer);
    };

    const handleChange = (e) => {
        setSearchTerm(e.target.value);
        handleSearch(e.target.value);
    };


    return (
        <>
            <div className="d-flex justify-content-between mb-3">
                <div>
                    <h5 className="fs-5 text-black">Product List</h5>
                    <span className=''>Get all the product data from the list below.</span>
                </div>
                <div className='d-flex'>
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
            <table className="table table-bordered table-responsive table-custom-bg shadow" >
                <thead>
                    <tr className='bg-dark'>
                        <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>SN</th>
                        {/* <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>SKU</th> */}
                        <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Product</th>
                        <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Price</th>
                        <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Brand</th>
                        <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Status</th>
                        <th scope="col" className='bg-table-head sm:w-[30%] md:w-[20%]  w-[15%]'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.length === 0 ? (
                        <tr>
                            <td colSpan="100%" className="text-center fw-light">No Data Available</td>
                        </tr>
                    ) : (
                        products.map((product, index) => (
                            <tr key={product.key} style={{ verticalAlign: 'middle' }}>
                                <th scope="row" style={{ width: '5%' }}>{index + 1}</th>
                                <td>
                                    <div className='d-flex'>
                                        <span>
                                            <img src={product.imagesArray[0] ? `/images/${product.imagesArray[0]}`:'/placeholder/no-image.png'} className='w-[40px] h-[40px] object-cover rounded-full'/>
                                        </span>
                                        <div>
                                            <span className='ms-2'>{product.name} ({product?.sku ?? "Not Assigned Yet"})</span>
                                            <div className='ms-2 fs-8 text-gray-500'>{product?.category?.name} , {product?.sub_category?.name}</div>
                                            {/* <div className='small ms-2'>SKU: {product.key}</div> */}
                                        </div>
                                    </div>
                                </td>
                                <td>Rs. {product.price}</td>
                                <td>{product.brand.name}</td>

                                <td>
                                    <div className="">
                                        <select
                                            name="status"
                                            id="stats"
                                            value={product.status}
                                            className='form-control'
                                            onChange={(e) => handleStatusChange(product.key, e.target.value)}
                                            disabled={can.edit_product === false}
                                        >
                                            <option value="active">Active</option>
                                            <option value="inactive">Inactive</option>
                                            {product?.status === "draft" && (
                                                <option value="draft" >Draft</option>
                                            )}
                                        </select>

                                    </div>
                                </td>
                                <td>
                                    {(can.edit || can.delete) ? (
                                        <div className='text-center'>
                                            {can.edit && (
                                                <Link href={`/admin/products/${product.key}/edit`} className="fs-6 px-3 -py-1 btn btn-outline-primary">
                                                    {/* <i className="ri-edit-line" title="Edit" style={{ verticalAlign: 'middle' }}></i>  */}
                                                    Edit
                                                </Link>
                                            )}
                                            {can.delete && (

                                                <span
                                                    onClick={() => handleDelete(product.key)}
                                                    className="ms-2 btn btn-outline-danger"
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    {/* <i className="ri-delete-bin-line" title="Delete" style={{ verticalAlign: 'middle' }}></i>  */}
                                                    Delete
                                                </span>
                                            )}
                                        </div>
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
        </>
    );
};

// Function to handle delete action
const handleDelete = (key) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this product?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(`/admin/products/${key}`, {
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
                router.post(`/admin/products/status/${key}`, {
                    _method: 'put',
                    status: newStatus,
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

export default ProductTable;
