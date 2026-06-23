import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { GoDotFill } from "react-icons/go";
import Swal from "sweetalert2";
import { router } from "@inertiajs/react";
// import { Link } from '@inertiajs/react';

const OrderDetailModel = ({ isOpen, onClose, order }) => {

  if (!isOpen || !order) return null;
  // Close modal if clicked outside of the modal content
  const handleOutsideClick = (e) => {
    if (e.target.id === "modal-overlay") {
      onClose(); // Close the modal
    }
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
        router.put(route('orders.cancel',order.order_number))
      }
    });
  };

  // Attach event listener to handle outside clicks when the modal is open
  useEffect(() => {
    if (isOpen) {
      window.addEventListener("click", handleOutsideClick);
    } else {
      window.removeEventListener("click", handleOutsideClick);
    }
    return () => {
      window.removeEventListener("click", handleOutsideClick); // Cleanup on component unmount
    };
  }, [isOpen]);


  return (
    <>
      <div
        id="modal-overlay"
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4 md:px-0"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-lg shadow-lg md:w-[820px] lg:max-w-screen-lg relative gap-4 p-5"
        >
          <div className="flex justify-between items-center w-full border-b pb-4">
            <div>
              <h2><span className="font-medium">Order Id:</span> #{order?.order_number}</h2>
              <h2 className="md:hidden"><span className="font-medium">Ordered Date:</span> {order?.created_at
                ? new Date(order.created_at).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })
                : 'N/A'}</h2>
            </div>
            <div className="hidden md:block">
              <h2>
                <span>Ordered Date: </span>
                {order?.created_at
                  ? new Date(order.created_at).toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })
                  : 'N/A'}
              </h2>
            </div>
            <div>
              <button className="p-1 px-3 rounded-xl bg-orange-100 text-orange-600 font-semibold flex items-center">
                <GoDotFill />
                {order?.order_status}
              </button>
            </div>
          </div>

          {order.order_items.map((order_item) => (
            <>
              <div className="border border-gray-300 rounded-xl mt-8 flex gap-5 items-center relative">
                <div>{console.log(order_item)
                }
                  <img
                    src={`/images/${order_item?.images[0]}`}
                    alt={order_item?.product.name}
                    className="size-36 object-cover rounded-l-xl"
                  />
                </div>
                <div>
                  {/* <p>{order?.order_number}</p> */}
                  <h2 className="font-medium">{order_item?.product.name}</h2>
                  <p className="font-semibold">Rs. {order_item?.unit_price} ({order_item.quantity})</p>
                  <p className="font-semibold">{order_item?.color && order_item?.size ? `${order_item?.color}-${order_item?.size}` : "Default"}</p>
                  <p className="absolute right-3 flex gap-3 items-center bottom-3">
                    <span className="hidden md:block">Cash on Delivery</span>
                    <img
                      src="/frontend/images/orderDetail/cashondelivery.png"
                      alt="cash on delivery"
                      className="w-6 md:w-8"
                    />
                  </p>
                </div>
              </div>
            </>
          ))}


          <div className="flex items-start justify-end border-t mt-4 border-gray-300 pt-4">
            {/* <div>
              <Link href={`/order-detail/${order?.id}`}>
                <button className="p-2 px-5 bg-gray-100 font-medium rounded-full hover:bg-gray-200 duration-300">
                  Product Detail
                </button>
              </Link>
            </div> */}
            <div className="w-full border border-gray-300 p-2 rounded-xl">
              <div className="flex justify-between pb-1">
                <h2 className="font-medium">Sub-total: </h2>
                <span className="font-medium">Rs. {order?.total_cost ?? 0}</span>
              </div>
              <div className="flex justify-between border-b pb-2 mb-2">
                <h2 className="font-medium">Discount: </h2>
                <span className="font-medium">Rs. {order?.discount ?? 0}</span>
              </div>
              <div className="flex justify-between">
                <h2 className="font-medium">Grand-Total: </h2>
                <span className="font-bold">
                  Rs. {order?.grand_total ?? 0}
                </span>
              </div>
            </div>
          </div>
          {order.order_status==="Pending" && (

            <div className="flex justify-end mt-4">
            <div className="border border-red-500 cursor-pointer text-red-700 hover:bg-red-500 hover:text-white px-3 py-2 rounded-lg" onClick={cancelOrder}>
              Cancel Order
            </div>
          </div>
          )}
        </motion.div >
      </div >
    </>
  );
};

export default OrderDetailModel;
