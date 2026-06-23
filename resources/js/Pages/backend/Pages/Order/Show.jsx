import { Link, router } from '@inertiajs/react';
import { IoMdArrowBack } from "react-icons/io";
import Swal from 'sweetalert2';
import 'sweetalert2/src/sweetalert2.scss'


import { useState } from 'react';
import StatusModel from './Partials/StatusModel';
import toast from 'react-hot-toast';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';

export default function Show({ order, order_statuses, order_histories, payment_information, shipping_information, billing_information, payment_statuses, date_datas }) {

    const [orderStatus, setOrderStatus] = useState(order_statuses.find((ord) => ord.display_name === order.order_status).id);
    const [isOpen, setIsOpen] = useState(false)

    const cancel_status_id = order_statuses.find((status) => status.name === "cancelled").display_name
    const pending_status_id = order_statuses.find((status) => status.name === "pending").display_name

    const toggleOrderStatus = () => {
        if (order.order_status === cancel_status_id) {
            toast.error('You cant change the status of cancelled order');
            return
        }
        setIsOpen(!isOpen)
    }

    const changeStatus = (newStatus) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Are you sure you want to change the status of this order? This change is irreversible!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm!"
        }).then((result) => {
            if (result.isConfirmed) {
                setOrderStatus(newStatus);
                submitForm(newStatus, null);
            }
        });
    };

    const cancelOrder = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "Are you sure you want to cancel this order? This change is irreversible!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm!"
        }).then((result) => {
            if (result.isConfirmed) {
                setOrderStatus(cancel_status_id);
                submitForm(cancel_status_id, payment_information.payment_status);
            }
        });
    };


    const changePaymentStatus = (newPaymentStatus) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Are you sure you want to change the payment status of this order?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm!"
        }).then((result) => {
            if (result.isConfirmed) {
                submitForm(null, newPaymentStatus);
            }
        });

    };

    const submitForm = (newOrderStatus, newPaymentStatus) => {
        const formData = new FormData();
        formData.append('_method', 'PUT');
        if (newOrderStatus) {
            formData.append('order_status', newOrderStatus);
        }
        if (newPaymentStatus) {
            formData.append('payment_status', newPaymentStatus);  // Add payment status to form data
        }
        router.post(`/admin/orders/${order.order_number}`, formData);
    };


    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = String(date.getDate()).padStart(2, '0'); // Add leading zero if needed
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are zero-indexed
        const year = date.getFullYear();

        return `${day}/${month}/${year}`; // Return formatted date
    };

    return (
        <>
            <StatusModel
                isOpen={isOpen}
                order_status={orderStatus}
                changeStatus={changeStatus}
                toggleEditAddress={toggleOrderStatus}
                order_statuses={order_statuses}
            />
            <AuthenticatedLayout>
                <div className="container mt-4">


                    <div className="d-flex gap-2 align-items-center justify-between">
                        <div className='flex align-items-center'>
                            <div className="px-2 py-1 rounded border">
                                <IoMdArrowBack />
                            </div>
                            <div className="px-2">
                                <ol className="breadcrumb fs-sm mb-1">
                                    <li className="breadcrumb-item active"><Link href={route('admin.dashboard')}>Home</Link></li>
                                    <li className="breadcrumb-item active"><Link href={route('orders.index')}>Order</Link></li>
                                    <li className="breadcrumb-item active">Show</li>
                                </ol>
                                <h4 className="main-title mb-0">Order Details</h4>
                            </div>
                        </div>
                        {order.order_status === pending_status_id && (
                            <div className='mt-4 text-end'>
                                <button className='btn btn-outline-danger' onClick={cancelOrder}>
                                    Cancel Order
                                </button>
                            </div>
                        )}
                    </div>



                    <div className="mt-4 p-4 w-auto border rounded-3 bg-white shadow-sm">
                        <h1 className="fw-semibold fs-3">Order #{order.order_number}</h1>

                        {/* <p className="text-primary py-1 px-2 fs-6 my-2 rounded d-inline-block" style={{ backgroundColor: 'rgb(239,246,255)' }}>
                        Ready for Ship
                    </p> */}
                        <div className="flex gap-3 mt-4">
                            {date_datas && Object.entries(date_datas).map(([key, value], index) => (
                                <div
                                    className="p-2 fw-light my-2 rounded-3 d-inline-block fs-8"
                                    style={{ backgroundColor: '#e5e7eb' }}
                                    key={index}
                                >
                                    <span className="text-dark fw-semibold">{key}: </span>
                                    <span className='fw-medium'>{new Date(value).toLocaleString()}</span>
                                </div>
                            ))}


                        </div>
                    </div>

                    <div className="flex justify-content-center mt-4 gap-3 ">
                        {/* Customer & Order Section */}
                        <div className="border rounded-3 w-100 p-6 bg-white shadow-sm">
                            <div className="d-flex justify-content-between">
                                <h1 className="fw-medium text-uppercase fs-5">Customer & Order</h1>
                            </div>

                            <div className="mt-3 fs-7 mb-3">
                                <ul className="list-unstyled">
                                    <li className="mb-2">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">Order Date:</h3>
                                            <h3 className="fs-7">{formatDate(order.created_at)}</h3>
                                        </div>
                                    </li>
                                    <li className="mb-2">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">User Name:</h3>
                                            <h3 className="fs-7">{order.customer ? order.customer.full_name : shipping_information?.full_name}</h3>
                                        </div>
                                    </li>
                                    <li className="mb-2">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7 my-auto">Order Status:</h3>
                                            <div
                                                name="order_status"
                                                id="order_status"
                                                className="form-control  border-secondary p-1 rounded fs-7 w-40 cursor-pointer"
                                                onClick={(e) => toggleOrderStatus(e)}
                                                disabled
                                            // onChange={(e) => changeStatus(e.target.value)}
                                            >
                                                {order.order_status}
                                                {/* {order_statuses.map((ord, index) => (
                                                <option key={index} value={ord.id}>
                                                    {ord.display_name}
                                                </option>
                                            ))} */}
                                            </div>
                                        </div>
                                    </li>
                                    <li className="mb-2">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">Payment Method:</h3>
                                            <h3 className=" fs-7">{payment_information.payment_method == "cod" ? "Cash on Delivery" : payment_information.payment_method}</h3>
                                        </div>
                                    </li>
                                    <li className="mb-2">
                                        <div className="d-flex justify-content-between" >
                                            <h3 className="fw-medium text-dark fs-7 my-auto">Payment Status:</h3>
                                            <select
                                                name="payment_status"
                                                id="payment_status"
                                                className="form-select  border-secondary p-1 rounded fs-6 w-40"
                                                value={payment_information.payment_status}
                                                onChange={(e) => changePaymentStatus(e.target.value)}
                                                disabled={order.order_status === cancel_status_id || payment_information.payment_status === "Completed"}
                                            >
                                                <option value='Pending'>Pending</option>
                                                <option value='Completed'>Completed</option>
                                            </select>
                                        </div>
                                    </li>
                                    <li className="mb-2">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">Total Amount:</h3>
                                            <h3 className=" fs-7">Rs {new Intl.NumberFormat('en-IN').format(order.grand_total)}</h3>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>


                        {/* Shipping Information Section */}
                        <div className="border rounded-3 w-100 mt-md-0 p-6 bg-white  shadow-sm">
                            <div className="d-flex justify-content-between gap-3">
                                <h1 className="fw-medium text-uppercase fs-5">{shipping_information.type == "both" ? "Shipping and Billing Information" : "Shipping Information"}</h1>
                            </div>
                            <div className="mt-3 fs-7">
                                <ul className="list-unstyled">
                                    <li className="mb-2">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">User Name:</h3>
                                            <h3 className=" fs-7">{shipping_information.full_name}</h3>
                                        </div>
                                    </li>
                                    <li className="mb-3">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">Address:</h3>
                                            <h3 className=" fs-7">{shipping_information.address}</h3>
                                        </div>
                                    </li>
                                    <li className="mb-3">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">City:</h3>
                                            <h3 className=" fs-7">{shipping_information.city}, {shipping_information.country}</h3>
                                        </div>
                                    </li>
                                    <li className="mb-3">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">State:</h3>
                                            <h3 className=" fs-7">{shipping_information.state}</h3>
                                        </div>
                                    </li>
                                    <li className="mb-3">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">Zip Code:</h3>
                                            <h3 className=" fs-7">{shipping_information.zip_code}</h3>
                                        </div>
                                    </li>
                                    <li className="mb-3">
                                        <div className="d-flex justify-content-between">
                                            <h3 className="fw-medium text-dark fs-7">Phone Number:</h3>
                                            <h3 className=" fs-7">{shipping_information.phone_number}</h3>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {shipping_information.type !== "both" ?
                            (
                                <div className="border rounded-3 w-100 mt-3 mt-md-0 p-6 bg-white  ">
                                    <div className="d-flex justify-content-between gap-3">
                                        <h1 className="fw-medium text-uppercase fs-5">Billing Information</h1>
                                    </div>
                                    <div className="mt-3 fs-7">
                                        <ul className="list-unstyled">
                                            <li className="mb-2">
                                                <div className="d-flex justify-content-between">
                                                    <h3 className="fw-medium text-dark fs-7">User Name:</h3>
                                                    <h3 className=" fs-7">{billing_information.full_name}</h3>
                                                </div>
                                            </li>
                                            <li className="mb-3">
                                                <div className="d-flex justify-content-between">
                                                    <h3 className="fw-medium text-dark fs-7">Address:</h3>
                                                    <h3 className=" fs-7">{billing_information.address}</h3>
                                                </div>
                                            </li>
                                            <li className="mb-3">
                                                <div className="d-flex justify-content-between">
                                                    <h3 className="fw-medium text-dark fs-7">City:</h3>
                                                    <h3 className=" fs-7">{billing_information.city}, {billing_information.country}</h3>
                                                </div>
                                            </li>
                                            <li className="mb-3">
                                                <div className="d-flex justify-content-between">
                                                    <h3 className="fw-medium text-dark fs-7">State:</h3>
                                                    <h3 className=" fs-7">{billing_information.state}</h3>
                                                </div>
                                            </li>
                                            <li className="mb-3">
                                                <div className="d-flex justify-content-between">
                                                    <h3 className="fw-medium text-dark fs-7">Zip Code:</h3>
                                                    <h3 className=" fs-7">{billing_information.zip_code}</h3>
                                                </div>
                                            </li>
                                            <li className="mb-3">
                                                <div className="d-flex justify-content-between">
                                                    <h3 className="fw-medium text-dark fs-7">Phone Number:</h3>
                                                    <h3 className=" fs-7">{billing_information.phone_number}</h3>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            ) : null
                        }
                    </div>



                    <div className="mt-3 border border-1 rounded-lg p-6 bg-white shadow-sm-sm">
                        <div className="flex justify-between">
                            <h1 className="uppercase fw-medium fs-5 mb-3">Items Ordered</h1>
                        </div>

                        <table className="table table-bordered table-responsive table-custom-bg w-100" >
                            <thead>
                                <tr className="bg-gray-100 text-left text-gray-500 font-medium">
                                    <th className="p-4 bg-table-head">S.N.</th>
                                    <th className="p-4 bg-table-head">Items Name</th>
                                    <th className="p-4 bg-table-head">Unit Price</th>
                                    <th className="p-4 bg-table-head">Quantity</th>
                                    <th className="p-4 bg-table-head">Total Price</th>
                                </tr>
                            </thead>
                            <tbody className='' style={{ verticalAlign: 'middle' }}>

                                {order.order_items.map((item, index) => (
                                    <tr className="font-medium" style={{ borderBottom: '1px solid #dbdbdb' }}>
                                        <td className='px-2'>{index + 1}</td>
                                        <td className="d-flex gap-2 items-center py-3 px-2">
                                            <img
                                                src={`/images/${item.images[0]}`}
                                                className="w-12 rounded-full object-cover"
                                                alt={item.product.name}
                                                style={{ width: '40px', height: '40px' }} />
                                            <div>
                                                <div className="">{item.product.name}</div>
                                                {item.sku ? (
                                                    <div className="text-gray-500 text-sm">
                                                        {item.sku}
                                                    </div>
                                                ) : (
                                                    <div className="text-gray-500 text-xs">
                                                        Default
                                                    </div>
                                                )}

                                            </div>
                                        </td>
                                        <td className="py-3 px-2">Rs {new Intl.NumberFormat('en-IN').format(item.unit_price)}</td>
                                        <td className="py-3 px-2">{item.quantity}</td>
                                        <td className="py-3 px-2">Rs {new Intl.NumberFormat('en-IN').format(item.unit_price * item.quantity)}</td>
                                    </tr>
                                ))}

                                {order?.discount && (
                                    <>
                                        <tr className="font-medium border-b">
                                            <td colSpan={3} className="">
                                            </td>
                                            <td className="py-3 px-2 text-right">Discount</td>
                                            <td className="py-3 px-2 text-right">Rs {new Intl.NumberFormat('en-IN').format(order?.discount)}</td>
                                        </tr>
                                    </>
                                )}

                                {order?.grand_total && (
                                    <>
                                        <tr className="font-medium border-b">
                                            <td colSpan={3} className="">
                                            </td>
                                            <td className="py-3 px-2 text-right font-bold">Grand Total</td>
                                            <td className="py-3 px-2 text-right font-bold">Rs {new Intl.NumberFormat('en-IN').format(order?.grand_total)}</td>
                                        </tr>
                                    </>
                                )}


                            </tbody>
                        </table>
                    </div>


                    <div className="mt-3 border border-1 rounded-lg p-6 bg-white shadow-sm w-50">


                        <h5 className=" uppercase fw-medium fs-5 mb-3">Order History:</h5>

                        <table className="table table-bordered table-responsive table-custom-bg " >
                            <thead className="bg-gray-200">
                                <tr>
                                    <th className="py-2 px-4 border-b  bg-table-head">SN</th>
                                    <th className="py-2 px-4 border-b bg-table-head">Order Status</th>
                                    <th className="py-2 px-4 border-b bg-table-head">Created At</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order_histories.map((history, index) => (
                                    <tr key={index} className="hover:bg-gray-100">
                                        <td className="py-2 px-4 border-b">{index + 1}</td>
                                        <td className="py-2 px-4 border-b">{history.order_status_name}</td>
                                        <td className="py-2 px-4 border-b">{new Date(history.created_at).toLocaleString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                    </div>

                </div>
            </AuthenticatedLayout>

        </>
    );
}

