import React, { useEffect, useState } from "react";
import SubMenu from "../../Components/ForDashboard/SubMenu";
import { motion } from "framer-motion";
import Product from "../../Data/Product.json";
import { Link } from '@inertiajs/react';
import { IoEyeOutline } from "react-icons/io5";
import OrderDetailModel from "../../Components/ForOrderDetail/OrderDetailModel";
import GuestLayout from "@/Layouts/frontend/GuestLayout";

const OrderDetail = ({ orders }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Handle closing the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null); // Clear selected order
  };

  // Handle preview button click
  const handlePreviewClick = (order) => {
    setSelectedProduct(order); // Set selected order data
    setIsModalOpen(true); // Open modal
  };


  return (
    <>
      <GuestLayout>
        <SubMenu />
        <div className="container mt-16 md:border border-gray-200 md:shadow rounded-lg p-4 md:p-8">
          <h2 className="text-3xl font-bold mb-8 uppercase">My Orders</h2>

          {orders.length > 0 ? (
            <>
              <div className="container">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 gap-y-8 md:gap-5">
                  {orders.map((order, index) => (
                    <motion.div
                      key={index}
                      className="relative"
                      initial="rest"
                      whileHover="hover"
                      animate="rest"
                    >
                      <img
                        src={
                          Array.isArray(order.images)
                            ? `/images/${order.images[0]}`
                            : '/placeholder/no-image.png'
                        }
                        alt={order?.name}
                        className="aspect-[3/3] object-cover rounded-lg"
                      />
                      <div className="p-1 pt-3">
                        <p className="font-semibold">State: {order?.order_status}</p>
                        <div className="py-2">
                          <p className="leading-5">Order ID: #{order.order_number}</p>
                          <div className="flex gap-4">
                            <p className="font-semibold text-red-500">
                              Rs. {order?.grand_total}
                            </p>
                          </div>
                        </div>
                        <p className="">Date: 2024/09/25</p>
                      </div>

                      {/* Wrap buttons in motion.div */}
                      <motion.div
                        className="absolute top-3 right-3 flex flex-col items-center gap-1" // Flexbox for vertical stacking
                        variants={{
                          rest: {
                            opacity: 0,
                            scale: 0,
                            transition: { duration: 0.3 },
                          },
                          hover: {
                            opacity: 1,
                            scale: 1,
                            transition: { duration: 0.3 },
                          },
                        }}
                      >
                        {/* Preview Button */}
                        <motion.button
                          onClick={() => handlePreviewClick(order)}
                          className="bg-white rounded p-2 font-semibold mt-1" // Add margin-top for spacing
                          initial={{ opacity: 0, scale: 0 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }} // Delay of 1 second after heart icon appears
                        >
                          <IoEyeOutline />
                        </motion.button>

                      </motion.div>
                      <button onClick={() => handlePreviewClick(order)} className="absolute top-3 right-3 bg-white rounded p-2 font-semibold">
                        <IoEyeOutline />
                      </button>

                    </motion.div>
                  ))}
                </div>
                <OrderDetailModel
                  isOpen={isModalOpen}
                  onClose={handleCloseModal}
                  order={selectedProduct}
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center">
              <p className="text-3xl font-bold text-gray-600">No orders found</p>
            </div>
          )}
        </div>
      </GuestLayout>
    </>
  );
};

export default OrderDetail;
