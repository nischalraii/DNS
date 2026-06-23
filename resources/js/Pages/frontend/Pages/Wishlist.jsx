import React, { useContext } from "react";
import { RiDeleteBin5Line } from "react-icons/ri";
import { motion } from "framer-motion";
import WishlistBanner from "../Components/ForWishlist/WishlistBanner";
import { Link, router } from '@inertiajs/react';
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import { handleError } from "@/Components/HandleToast";

const Wishlist = ({ wishlist }) => {

  const removeFromWishlist = (e, prodKey) => {
    e.stopPropagation();
    e.preventDefault();

    const formData = new FormData

    formData.append('key',prodKey);
    formData.append('_method','DELETE')
  
    router.post(route('wishlist.remove'), formData, {
      preserveScroll:true,
      onError: (error) => {
        handleError(error);
      },
    });
  };

  return (
    <>
      <GuestLayout>
        <WishlistBanner />
        <div className="container px-4 md:px-0 mt-16">
          {wishlist.length === 0 ? (
            // If wishlist is empty, display a message and "Back to Shopping" button
            <div className="text-center my-10">
              <img
                src="/frontend/images/wishlist/emptywishlist.webp"
                alt="empty wishlist"
                className="mx-auto w-52 md:w-80"
              />
              <h2 className="text-2xl font-semibold mt-4">
                Your Wishlist is Empty
              </h2>
              <p className="mb-7 mt-2">
                You haven't added any products to your wishlist yet.
              </p>
              <Link
                href={route('shop')} // Adjust this route as per your routing structure
                className="bg-black text-white px-6 p-3 rounded"
              >
                Back to Shopping
              </Link>
            </div>
          ) : (
            // If there are items in the wishlist, display them
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 gap-y-8 md:gap-y-8 md:gap-5">
              {wishlist.map((wishlist, index) => (
                <Link href={route('productDetail',wishlist?.product.slug)}>
                  <motion.div
                    key={index}
                    className="relative"
                    initial="rest"
                    whileHover="hover"
                    animate="rest"
                  >
                    <img
                      src={wishlist?.images ? `/images/${wishlist.images[0]}` : '/placeholder/no-image.png'}
                      alt={wishlist?.product?.name}
                      className="aspect-[3/3] object-cover rounded-lg"
                    />
                    <div className="p-1 pt-3">
                      <p className="leading-5 pb-1">{wishlist?.product?.name}</p>
                      <div className="flex gap-4">
                        {wishlist?.product.price_after_discount !== wishlist?.product.price ? (
                          <>
                            <p className="text-gray-500">
                              <strike>Rs. {wishlist?.product.price}</strike>
                            </p>
                            <p className="font-semibold text-red-500">
                              Rs. {wishlist?.product.price_after_discount}
                            </p>
                          </>
                        ) : (
                          <p className="font-semibold text-red-500">
                            Rs. {wishlist?.product.price}
                          </p>
                        )}
                      </div>
                    </div>

                    <motion.button
                      onClick={(e) => removeFromWishlist(e,wishlist?.product?.key)}
                      className="absolute top-3 right-3 bg-white rounded p-2 font-semibold hidden md:block"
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
                      <RiDeleteBin5Line />
                    </motion.button>

                    <motion.button
                      onClick={(e) => removeFromWishlist(e,wishlist?.product?.key)}
                      className="absolute top-3 right-3 bg-white rounded p-2 font-semibold md:hidden"
                    >
                      <RiDeleteBin5Line />
                    </motion.button>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </GuestLayout>
    </>
  );
};

export default Wishlist;
