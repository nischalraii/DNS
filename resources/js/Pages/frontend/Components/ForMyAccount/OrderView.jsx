import React, { useEffect, useState } from 'react'
import OrderDetailModel from '../ForOrderDetail/OrderDetailModel'
import Product from "../../Data/Product.json";
import { motion } from "framer-motion";
import { Link } from '@inertiajs/react';
import { IoEyeOutline } from 'react-icons/io5';
import { GoArrowRight } from "react-icons/go";

const OrderView = ({ orders }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Handle closing the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null); // Clear selected product
  };

  // Handle preview button click
  const handlePreviewClick = (order) => {
    setSelectedProduct(order); // Set selected product data
    setIsModalOpen(true); // Open modal
  };

  useEffect(() => {
    console.log(selectedProduct)
  }, [selectedProduct])

  console.log(orders);
  

  return (
    <>
      <div className='p-6 border border-black rounded-xl'>
        <div className='flex border-b border-gray-300 pb-3 mb-5 justify-between'>
          <h2 className='text-xl uppercase font-semibold '>View Order</h2>
          <Link href="/all_orders">
            <button className='flex items-center gap-1 hover:border-b border-black'>View All <GoArrowRight /></button>
          </Link>
        </div>
        <div className="grid gap-5">
          {orders.map((order, index) => (
            <motion.div
              key={index}
              className="relative"
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              <div className='flex items-center border gap-3 border-gray-300 rounded-xl'>
                <div className='h-full'>
                  <img
                    src={
                      Array.isArray(order.images)
                        ? `/images/${order.images[0]}`
                        : 'placeholder/no-image.png'
                    }
                    alt={order?.name}
                    className="w-28 h-full object-cover rounded-l-xl"
                  />
                </div>
                <div>
                  <Link href={`/product-detail/${order?.id}`}>
                    <div className="p-1 pt-3">
                      <p className="font-semibold">State: {order?.order_status}</p>
                      <div className='py-1'>
                        <p className="leading-5">Order ID: #{order.order_number}</p>
                        {/* <div className="flex gap-4">
                      {product.oldprice && (
                        <p className="text-gray-500">
                          <strike>Rs. {product.oldprice}</strike>
                        </p>
                      )}
                      <p className="font-semibold">
                        Rs. {product?.price}
                      </p>
                    </div> */}
                      </div>
                      <p>Date: {order?.created_at
                        ? new Date(order.created_at).toLocaleDateString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })
                        : 'N/A'}</p>
                    </div>
                  </Link>
                </div>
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
  )
}

export default OrderView