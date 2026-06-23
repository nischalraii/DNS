import React from 'react';
import { Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { FaBan, FaCheckCircle, FaHourglassHalf, FaTruck, FaUndo } from 'react-icons/fa';
import { handleError } from '@/Components/HandleToast';


const OrderTable = ({ orders, can }) => {

    const no_user_image_url = "placeholder/no-user.webp";


    const statusStyles = {
        Cancelled: {
            border: "border-red-400",
            bg: "bg-red-50",
            text: "text-red-700",
            icon: <FaBan className="text-red-800" />,
        },
        Delivered: {
            border: "border-blue-400",
            bg: "bg-blue-50",
            text: "text-blue-700",
            icon: <FaCheckCircle className="text-blue-600" />,
        },
        Pending: {
            border: "border-green-400",
            bg: "bg-green-50",
            text: "text-green-700",
            icon: <FaHourglassHalf className="text-green-600" />,
        }, 'In Transit': {
            border: "border-yellow-400",
            bg: "bg-yellow-50",
            text: "text-yellow-700",
            icon: <FaTruck className="text-yellow-600" />,
        },
        Returned: {
            border: "border-purple-400",
            bg: "bg-purple-50",
            text: "text-purple-700",
            icon: <FaUndo className="text-purple-600" />,
        },
    };

    const renderStatus = (status) => {
        const styles = statusStyles[status];
        return (
            <div
                className={`flex items-center gap-2 border px-3 py-1 w-28 rounded-full ${styles.border} ${styles.bg} ${styles.text}`}
            >
                <span>{styles.icon}</span>
                <h1>{status}</h1>
            </div>
        );
    };

    return (
        <>

            <div className="overflow-x-scroll md:overflow-auto custom-scrollbar mt-4">
                <table className="  text-xs border border-gray-300 w-full">
                    <tr className=" border  uppercase bg-gray-100 text-left text-gray-500 font-medium  ">
                        <th className="p-2">SN</th>
                        <th className="p-2">Order</th>
                        <th className="p-2">User</th>
                        {/* <th className="p-2">Product</th> */}
                        <th className="p-2">Total</th>
                        <th className="p-2">Payment Method</th>
                        <th className="p-2">Order Status</th>
                        <th className="p-2">Action</th>
                    </tr>
                    <tbody className='border'>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="100%" className="text-center py-3">No Data Available</td>
                            </tr>
                        ) : (
                            
                            orders.map((order, index) => {

                                return (
                                    <tr className="font-medium border border-b" key={index}>
                                        <td className="py-3 px-2">{index + 1}</td>
                                        <td className="py-3 px-2 ">
                                            <div className='flex ms-2 p-1 text-center' >
                                                <img
                                                    src={order.images ? (`/images/${order.images[0]}`) : no_user_image_url}
                                                    className="w-11 h-11 object-cover rounded-full"
                                                    alt=""
                                                />
                                                <div>
                                                    <div className='ms-2'>{order.order_number}</div>
                                                    <div className='ms-2 text-xs text-muted'>{order.order_items_count} Item</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="md:flex gap-2 items-center py-3 px-2">
                                            <div className="md:text-left text-center mt-2 md:mt-0">
                                                <h1 className="font-medium mb-1">{order.customer.full_name}</h1>
                                                <p className="text-gray-500  text-[0.65rem]">
                                                    {order.customer.phone_number}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="py-3 px-2">Rs {order.grand_total}</td>

                                        <td className="py-3 px-2">
                                            Cash on Delivery
                                        </td>
                                        <td className="py-3 px-2 ">
                                            {renderStatus(order.order_status)}
                                        </td>
                                        <td className=" ">
                                            <Link href={route('orders.show',order.order_number)} className="rounded-lg border border-gray-300  py-1 px-4  ">
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                )
                            })
                        )}

                    </tbody>
                </table>
            </div>

            {/* 
            <div className="shadow mb-0 mt-5">

                <table className="table table-bordered table-custom-bg">
                    <thead>
                        <tr className=''>
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>SN</th>
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Order Number</th>
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Customer</th>
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Total Amount</th>
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Payment Method</th>
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Order Status</th>
                            <th scope="col" className='bg-table-head' style={{ width: 'auto' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="100%" className="text-center">No Data Available</td>
                            </tr>
                        ) : (
                            orders.map((order, index) => {

                                return (
                                    <tr key={order.order_number}>
                                        <th scope="row">{index + 1}</th>
                                        <td><div>{order.order_number} ({order.order_items})</div></td>
                                        <td><i className='ri-user-line me-2' style={{ verticalAlign: 'middle' }} />{order.customer_name}<br />
                                            <i className='ri-phone-line me-2' style={{ verticalAlign: 'middle' }}></i><span>{order.customer_phone}</span><br />
                                        </td>
                                        <td>Rs. {order.total_amount}</td>
                                        <td>{order.payment_method === "cod" ? "Cash On Devilvery" : order.payment_method}<br />
                                            <span className={`badge rounded-pill fw-bold text-white ${order.payment_status === "Completed" ? 'text-bg-success' : 'text-bg-warning'}`}>
                                                {order.payment_status}
                                            </span>
                                        </td>
                                        <td>
                                            {{
                                                "Pending": <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className='me-1' style={{ width: '1.2em', height: '1.2em', verticalAlign: 'middle', display: 'inline-block' }}><path d="M6 4H4V2H20V4H18V6C18 7.61543 17.1838 8.91468 16.1561 9.97667C15.4532 10.703 14.598 11.372 13.7309 12C14.598 12.628 15.4532 13.297 16.1561 14.0233C17.1838 15.0853 18 16.3846 18 18V20H20V22H4V20H6V18C6 16.3846 6.81616 15.0853 7.8439 14.0233C8.54682 13.297 9.40202 12.628 10.2691 12C9.40202 11.372 8.54682 10.703 7.8439 9.97667C6.81616 8.91468 6 7.61543 6 6V4ZM8 4V6C8 6.88457 8.43384 7.71032 9.2811 8.58583C10.008 9.33699 10.9548 10.0398 12 10.7781C13.0452 10.0398 13.992 9.33699 14.7189 8.58583C15.5662 7.71032 16 6.88457 16 6V4H8ZM12 13.2219C10.9548 13.9602 10.008 14.663 9.2811 15.4142C8.43384 16.2897 8 17.1154 8 18V20H16V18C16 17.1154 15.5662 16.2897 14.7189 15.4142C13.992 14.663 13.0452 13.9602 12 13.2219Z"></path></svg>,
                                                "In Transit": <i className="ri-truck-line inline-block me-1" style={{ verticalAlign: 'middle', display: 'inline-block' }}></i>,
                                                "Delivered": <i className="ri-checkbox-circle-line me-1" style={{ verticalAlign: 'middle', display: 'inline-block' }}></i>,
                                                "Returned": <i className="ri-arrow-go-back-line me-1" style={{ verticalAlign: 'middle', display: 'inline-block' }}></i>,
                                                "Cancelled": (
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className='me-1' fill="currentColor" style={{ width: "1.2em", height: "1.2em", verticalAlign: 'middle', display: 'inline-block' }}><path d="M7.0943 5.68009L18.3199 16.9057C19.3736 15.5506 20 13.8491 20 12C20 7.58172 16.4183 4 12 4C10.1509 4 8.44939 4.62644 7.0943 5.68009ZM16.9057 18.3199L5.68009 7.0943C4.62644 8.44939 4 10.1509 4 12C4 16.4183 7.58172 20 12 20C13.8491 20 15.5506 19.3736 16.9057 18.3199ZM4.92893 4.92893C6.73748 3.12038 9.23885 2 12 2C17.5228 2 22 6.47715 22 12C22 14.7611 20.8796 17.2625 19.0711 19.0711C17.2625 20.8796 14.7611 22 12 22C6.47715 22 2 17.5228 2 12C2 9.23885 3.12038 6.73748 4.92893 4.92893Z"></path></svg>
                                                ),
                                            }[order.status] || ''}
                                            <span>{order.status}</span>
                                        </td>
                                        <td>
                                            {can.view_order && (

                                                <Link href={`/admin/orders/${order.order_number}`} className="fs-6 btn btn-outline-primary ">
                                                    <i className="ri-eye-line" title="View" style={{ verticalAlign: 'middle' }}></i> 
                                                    View
                                                </Link>
                                            )}
                                        </td>
                                        <span
                                        onClick={() => handleDelete(order.key)}
                                        className="ms-2 text-danger"
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <i className="ri-delete-bin-line fw-bold ms-3" title="Delete"></i>
                                    </span>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>

            </div> */}
        </>
    );
};

// Function to handle delete action
const handleDelete = (key) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this order?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(`/orders/${key}`, {
                preserveState: true,
                onError: () => {
                    handleError(error)
                }
            });
        }
    });

};

export default OrderTable;



