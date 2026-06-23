import React, { useContext, useState } from "react";
import Product from "../../Data/Product.json";
import { Link } from '@inertiajs/react';
import { WishlistContext } from "../../Context/WishlistContext";
import { motion } from "framer-motion";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoEyeOutline } from "react-icons/io5";
import QuickView from "../QuickView";

const BestSeller = ({section}) => {
  
  const { addToWishlist } = useContext(WishlistContext);
  const newProduct = section.products;
  const [selectedProduct, setSelectedProduct] = useState(null); // State to store selected product
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility

  // Handle adding to wishlist
  const handleAddToWishlist = (product) => {
    const wishlistItem = {
      id: product.id,
      name: product.name,
      price: product.price,
      image: Array.isArray(product.image) ? product.image[0] : product.image, // Handle single or array images
      quantity: 1,
    };
    addToWishlist(wishlistItem); // Add the item to the wishlist
  };

  // Handle preview button click
  const handlePreviewClick = (product) => {
    setSelectedProduct(product); // Set selected product data
    setIsModalOpen(true); // Open modal
  };

  // Handle closing the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null); // Clear selected product
  };

  return (
    <>
      <div className="container px-4 md:px-0">
        <h1 className="text-xl font-medium uppercase pb-1 text-center">
          {section.title}
        </h1>
        <div className="flex items-center gap-3 justify-center pb-8">
          <hr className="w-14 border border-gray-300" />
          <img src="/images/for-title.png" alt="" />
          <hr className="w-14 border border-gray-300" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {newProduct.map((product, index) => (
            <motion.div
              key={index}
              className="relative"
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              <Link href={route('productDetail',product.slug)}>
                <img
                  src={JSON.parse(product.images)[0]?`/images/${JSON.parse(product.images)[0]}`:'/placeholder/no-image.png'}
                  alt={product?.name}
                  className="aspect-[3/3] object-cover rounded-lg"
                />
                <div className="p-1 pt-3">
                  <p className="leading-5 pb-1">{product?.name}</p>
                  <div className="flex gap-4">
                    {product?.price_after_discount !== product?.price ? (
                      <>
                        <p className="text-gray-500">
                          <strike>Rs. {product?.price}</strike>
                        </p>
                        <p className="font-semibold text-red-500">
                          Rs. {product?.price_after_discount}
                        </p>
                      </>
                    ) : (
                      <p className="font-semibold text-red-500">
                        Rs. {product?.price}
                      </p>
                    )}
                  </div>
                </div>
              </Link>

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
                {/* Heart Button */}
                <motion.button
                  onClick={() => handleAddToWishlist(product)} // Pass the product to handleAddToWishlist
                  className="bg-white rounded p-2 font-semibold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <IoIosHeartEmpty />
                </motion.button>

                {/* Preview Button */}
                <motion.button
                  onClick={() => handlePreviewClick(product)}
                  className="bg-white rounded p-2 font-semibold mt-1" // Add margin-top for spacing
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 1 }} // Delay of 1 second after heart icon appears
                >
                  <IoEyeOutline />
                </motion.button>
              </motion.div>
              <motion.button onClick={() => handleAddToWishlist(product)} className="absolute top-1 right-2 z-20 bg-white rounded p-2 font-semibold mt-1 md:hidden"><IoIosHeartEmpty /></motion.button>
              <motion.button onClick={() => handlePreviewClick(product)} className="absolute top-11 right-2 z-20 bg-white rounded p-2 font-semibold mt-1 md:hidden"><IoEyeOutline /></motion.button>
            </motion.div>
          ))}
        </div>
        <QuickView
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          product={selectedProduct}
        />
      </div>
    </>
  );
};

export default BestSeller;
