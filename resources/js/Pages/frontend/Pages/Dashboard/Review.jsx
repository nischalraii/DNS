import React, { useState } from "react";
import SubMenu from "../../Components/ForDashboard/SubMenu";
import Product from "../../Data/Product.json";
import ReviewPopModal from "../../Components/ForReview/ReviewPopModel";
import { Rating } from "@mui/material";
import { motion } from "framer-motion";
import GuestLayout from "@/Layouts/frontend/GuestLayout";

const Review = ({ reviewedOrderItems, nonReviewedOrderItems }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("toReview");
  const [isOpen, setIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);



  const newProduct = Product.filter(
    (product) => product?.tag === "best seller"
  );

  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null);
  };

  const tabVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  const handleImageClick = (index) => {
    setCurrentImageIndex(index);
    setIsOpen(true);
  };


  return (
    <>
      <GuestLayout>
        <SubMenu />
        <div className="container my-8">
          <ul className="flex gap-4 items-center">
            <li
              className={`p-1 px-4 rounded-full cursor-pointer ${activeTab === "toReview" ? "bg-gray-500 text-white" : "hover:bg-gray-100"
                }`}
              onClick={() => setActiveTab("toReview")}
            >
              To Review
            </li>
            <hr className="h-6 bg-gray-300 w-px" />
            <li
              className={`p-1 px-4 rounded-full cursor-pointer ${activeTab === "viewReview" ? "bg-gray-500 text-white" : "hover:bg-gray-100"
                }`}
              onClick={() => setActiveTab("viewReview")}
            >
              View Review
            </li>
          </ul>
        </div>

        <div className="container px-4 md:px-0">
          {activeTab === "toReview" && (
            <motion.div
              className="grid md:grid-cols-2 gap-3 gap-y-6 md:gap-6"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={tabVariants}
              transition={{ duration: 0.3 }}
            >
              {nonReviewedOrderItems.length > 0 ? nonReviewedOrderItems.map((item, index) => (
                <div key={index}>
                  <div className="flex border rounded border-gray-300 shadow relative">
                    <div className="w-[24%]">
                      {console.log(item)
                      }
                      <img
                        src={item?.stock?.color?.images[0] ? `/images/${item?.stock?.color?.images[0]?.name}` : item?.product.all_images[0] ? `/images/${item?.product?.all_images[0]}` : '/placeholder/no-image.png'}
                        alt={item?.product?.name}
                        className="md:size-36 object-cover rounded-l"
                      />
                    </div>
                    <div className="w-[80%] px-3">
                      <h2 className="font-medium mt-2 line-clamp-2">
                        {item?.product?.name}
                      </h2>
                      <p className=" text-xs">({item?.stock?.sku})</p>
                      <p className="pt-1">Rs. {item?.unit_price}</p>
                    </div>
                    <button
                      className="absolute bottom-4 right-4 p-1 px-4 rounded hover:bg-black hover:text-white duration-300 border border-black"
                      onClick={() => handleOpenModal(item)}
                    >
                      Review
                    </button>
                  </div>
                </div>
              )) : (
                <div className="flex col-span-2 items-center justify-center">
                  <p className="text-3xl font-bold text-gray-600">No orders to review</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "viewReview" && (
            <motion.div
              className="grid md:grid-cols-2 gap-3 gap-y-6 md:gap-6"
              initial="hidden"
              animate="visible"
              exit="exit"
              variants={tabVariants}
              transition={{ duration: 0.3 }}
            >
              {reviewedOrderItems.length > 0 ? reviewedOrderItems.map((item, index) => (
                <div key={index}>
                  <div className="flex border rounded border-gray-300 shadow relative h-full">
                    <div className="w-[24%]">
                      <img
                        src={item?.product?.all_images[0] ? `/images/${item?.product?.all_images[0]}` : '/placeholder/no-image.png'}
                        alt={item?.product?.name}
                        className="w-[20vh] h-full object-cover rounded-l"
                      />
                    </div>
                    <div className="w-[80%] px-3">
                      <h2 className="font-medium mt-2 line-clamp-2">
                        {item?.product?.name}
                      </h2>
                      <p className="text-xs">({item?.stock?.sku})</p>

                      <p className="pt-1">Rs. {item?.unit_price}</p>
                      <p className="py-3">
                        "{item?.review?.review}"
                      </p>
                      {item?.review?.images?.length > 0 && (

                        <div className="flex gap-2 py-5">
                          {item?.review?.images.map((img, index) => (
                            <img
                              key={index}
                              src={`/images/${img}`}
                              alt={`review image ${index}`}
                              className="size-16 cursor-pointer object-contain"
                              onClick={() => handleImageClick(index)}
                            />
                          ))}
                        </div>
                      )}
                      <Rating
                        name="read-only"
                        value={item?.review?.rating}
                        // onChange={(event, newValue) => setRating(newValue)}
                        readOnly
                        className="mb-4"
                      />
                    </div>
                  </div>
                </div>
              )) : (
                <div className="flex col-span-2 items-center justify-center">
                  <p className="text-3xl font-bold text-gray-600">No previous reviews
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {selectedProduct && (
          <ReviewPopModal
            open={isModalOpen}
            handleClose={handleCloseModal}
            item={selectedProduct}
          />
        )}

        {isOpen && (
          <Lightbox
            open={isOpen}
            close={() => setIsOpen(false)}
            slides={images.map((src) => ({ src }))}
            index={currentImageIndex}
            onIndexChange={setCurrentImageIndex}
          />
        )}
      </GuestLayout>
    </>
  );
};

export default Review;
