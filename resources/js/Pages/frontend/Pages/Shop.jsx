import React, { useContext, useEffect, useState } from "react";
import ShopBanner from "@/Pages/frontend/Components/ForShop/ShopBanner";
import Filter from "@/Pages/frontend/Components/ForShop/Filter";
import { Link, router } from '@inertiajs/react';
import { motion } from "framer-motion";
import { IoIosHeartEmpty } from "react-icons/io";
import { IoEyeOutline } from "react-icons/io5";
import QuickView from "../Components/QuickView";
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import { handleError } from "@/Components/HandleToast";
import PaginationComponent from "@/Components/PaginationComponent";

const Shop = ({ categories, brands,category,sub_category }) => {      

  const [shop, setShop] = useState({ data: [], links: [] });
  const [selectedProduct, setSelectedProduct] = useState(null); // State to store selected product
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility

  // States for filters
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedValue, setSelectedValue] = useState(8);
  const [selectedSortOption, setSelectedSortOption] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null); // State for selected brands
  const [selectedCategory, setSelectedCategory] = useState(category ?? null);
  const [priceRange, setPriceRange] = useState(null);
  
  // State to control when to fetch the data (triggered by the filter button)

  const fetchProducts = async () => {
    try {
      const params = new URLSearchParams();

      if (currentPage) params.append('page', currentPage);
      if (selectedValue) params.append('perPage', selectedValue);
      if (selectedSortOption) params.append('sort_order', selectedSortOption);
      if (selectedBrand) params.append('brand', selectedBrand?.slug);
      if (selectedCategory) params.append('category', selectedCategory?.slug);
      if (priceRange) params.append('price', priceRange);

      const queryString = params.toString();
      const response = await fetch(`/api/shop-products?${queryString}`);

      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }

      const data = await response.json();

      setShop(data);
    } catch (error) {
      handleError(error);
    }
  };

  // Handle preview button click
  const handlePreviewClick = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true); // Open modal
  };

  // Handle closing the modal
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProduct(null); // Clear selected product
  };

  const handleBrandSelect = (brand) => {
    setSelectedBrand(brand);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  const handleSortSelect = (option) => {
    setSelectedSortOption(option);
  };

  // Handle the "Filter" button click
  const handleFilter = () => {
    fetchProducts(); // Trigger the fetch
  };

  // Handle the "Reset" button click
  const handleReset = () => {
    router.get('shop')
  };


  //add to wishlist

  const addToWishlist = (productKey) => {
    
    router.post(route('wishlist.store'), {key: productKey}, {
      preserveScroll:true,
      onError: () => {
        handleError(error);
      }
    })
  }


  // Initial fetch when the component is mounted
  useEffect(() => {
    fetchProducts();
  }, []); // Only fetch once on initial render


  return (
    <GuestLayout>
      <ShopBanner />
      <div className="container pb-6 px-4 md:px-0">
        <Filter
          categories={categories}
          brands={brands}
          selectedBrand={selectedBrand}
          handleBrandSelect={handleBrandSelect}
          selectedCategory={selectedCategory}
          handleCategorySelect={handleCategorySelect}
          selectedSort={selectedSortOption}
          handleSortSelect={handleSortSelect}
          selectedValue={selectedValue}
          setSelectedValue={setSelectedValue}
          handleFilter={handleFilter} // Pass the handleFilter function
          handleReset={handleReset}
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 gap-y-8 md:gap-y-8 md:gap-5">
          {shop.data.length > 0 ? shop.data.map((product, index) => (
            <motion.div
              key={index}
              className="relative"
              initial="rest"
              whileHover="hover"
              animate="rest"
            >
              <div className="relative">
                <Link href={route('productDetail', product?.slug)}>
                  <motion.img
                    onClick="hover"
                    src={product?.all_images.length > 0 ? `/images/${product?.all_images[0]}` : 'placeholder/no-image.png'}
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
                    {product?.discount_percent !== 0 && (
                      <p className="absolute top-3 left-3 bg-white rounded p-px px-1 text-xs font-semibold shadow-md">
                        -{product?.discount_percent}%
                      </p>
                    )}
                  </div>
                </Link>

                <motion.div
                  className="absolute top-3 right-3 flex flex-col items-center gap-1"
                  variants={{
                    rest: { opacity: 0, scale: 0, transition: { duration: 0.3 } },
                    hover: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
                  }}
                >
                  <motion.button
                    className="bg-white rounded p-2 font-semibold hidden md:block"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    onClick={()=>addToWishlist(product?.key)}
                  >
                    <IoIosHeartEmpty />
                  </motion.button>

                  <motion.button
                    onClick={() => handlePreviewClick(product)}
                    className="bg-white rounded p-2 font-semibold mt-1 hidden md:block"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <IoEyeOutline />
                  </motion.button>
                </motion.div>
                <motion.button
                  onClick={() => handlePreviewClick(product)}
                  className="absolute top-11 right-2 bg-white rounded p-2 font-semibold mt-1 md:hidden"
                >
                  <IoEyeOutline />
                </motion.button>
              </div>
            </motion.div>
          )): (
            <div className="text-3xl font-bold text-gray-700 w-full col-span-4 text-center">
              No Products Available
            </div>
          )}
        </div>
        <div className="mt-8">

        </div>
      </div>
      <QuickView
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        product={selectedProduct}
      />
    </GuestLayout>
  );
};

export default Shop;
