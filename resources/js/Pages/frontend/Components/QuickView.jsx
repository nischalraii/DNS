import React, { useContext, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SlClose } from "react-icons/sl";
import { GoChevronDown, GoDotFill } from "react-icons/go";
import { HiArrowUpRight } from "react-icons/hi2";
import { Link, router } from '@inertiajs/react';
import toast from "react-hot-toast";
import { handleError } from "@/Components/HandleToast";

const QuickView = ({ isOpen, onClose, product }) => {

  if (!isOpen || !product) return null;
  // Close modal if clicked outside of the modal content
  const handleOutsideClick = (e) => {
    if (e.target.id === "modal-overlay") {
      onClose(); // Close the modal
    }
  };

  const [image, setImage] = useState(null);

  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [variantCheckResponse, setVariantCheckResponse] = useState(null);
  const [selectedVariantPrice, setSelectedVariantPrice] = useState(null);

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);


  const options = Array.from({ length: 15 }, (_, i) => i + 1);


  function isNumeric(value) {
    return !isNaN(value) && !isNaN(parseFloat(value));
  }

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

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

  // Handle adding to cart
  const handleAddToCart = () => {
    if (product.has_variant && (!selectedColor || !selectedSize)) {
      toast.error("Please select a color and size."); // Display toast error message
      return;
    }
    if (variantCheckResponse.status !== "success") {
      toast.error(variantCheckResponse.message);
      return;
    }

    router.post(route('cart.store'), {
      key: product.key,
      color: selectedColor,
      size: selectedSize,
      quantity: quantity
    }, {
      preserveScroll:true,
      onError: (error) => {
        handleError(error)
      }
    })
  };

  const checkProductStock = async () => {
    const response = await fetch(`/api/check_product_stock?product=${product?.key}&color=${selectedColor?.id ?? null}&size=${selectedSize?.id ?? null}`);

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    setVariantCheckResponse(data);
  }

  useEffect(() => {
    if (selectedColor !== null && selectedSize !== null) {
      checkProductStock();
    }
  }, [selectedColor, selectedSize])


  useEffect(() => {
    if (product) {
      setImage(product?.all_images[0]?.name)
    } else {
      setImage(null)
    }

    if (!product.has_variant) {
      checkProductStock();
    }

  }, [product])

  const handleInputChange = (e) => {
    const value = Number(e.target.value);
    if (!isNaN(value) && value >= 1) {
      setQuantity(value);
    }
  };

  const handleOptionSelect = (value) => {
    setQuantity(value);
    setIsDropdownOpen(false); // Close dropdown after selection
  };



  return (
    <div
      id="modal-overlay"
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4 md:px-0"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-lg shadow-lg w-[95%] md:w-[820px] lg:max-w-screen-lg relative md:flex gap-4" // Added 'relative' for proper positioning of the close button
      >

        <div className="md:w-[50%] h-[30vh] md:h-[40vh] lg:h-[70vh]">
          <img
            src={product.all_images ? `/images/${product.all_images[0]}` : '/placeholder/no-image.png'}
            alt={product.name}
            className="rounded-l-lg h-full w-full object-contain md:object-cover border-r border-gray-300 rounded"
          />
        </div>

        <div className="md:w-[50%] p-5">
          <div className="border-b border-gray-300 pb-3">
            <p className="text-sm">{product?.sku}</p>
            <h2 className="text-lg py-1">{product?.name}</h2>
            {variantCheckResponse ? (
              <>
                {product?.discount_percent !== 0 ? (
                  <>
                    <span className="text-gray-500 text-sm">
                      <strike>Rs. {variantCheckResponse?.price}</strike>
                    </span>
                    <span className="font-semibold text-red-500 text-lg ms-2">
                      Rs. {variantCheckResponse.price - (variantCheckResponse?.price * (parseInt(product?.discount_percent) / 100))}
                    </span>
                  </>
                ) : (
                  <p className="font-semibold text-red-500 text-lg">
                    Rs. {variantCheckResponse.price}
                  </p>
                )}
              </>
            ) : (
              <>
                {product?.discount_percent !== 0 ? (
                  <>
                    <span className="text-gray-500 text-sm">
                      <strike>Rs. {product?.price}</strike>
                    </span>
                    <span className="font-semibold text-red-500 text-lg ms-2">
                      Rs. {product?.price_after_discount}
                    </span>
                  </>
                ) : (
                  <p className="font-semibold text-red-500 text-lg">
                    Rs. {product?.price}
                  </p>
                )}
              </>
            )}
          </div>


          <div className="flex items-center mb-6 my-4 justify-between">
            {/* for color */}
            <div className="w-full">
              <div className="flex items-center justify-between w-full pb-4">
                <h3 className="uppercase text-sm font-semibold">Color</h3>
                {variantCheckResponse && (
                  <>
                    <div
                      className={`badge text-sm badge-sm px-2 p-1 rounded-md text-center flex items-center gap-1 ${variantCheckResponse.status === 'success'
                        ? 'text-green-800 bg-green-100 border border-green-200'
                        : 'text-red-800 bg-red-100 border border-red-200'
                        }`}
                    >
                      <GoDotFill />
                      {variantCheckResponse.message}
                    </div>
                  </>
                )}
              </div>
              <ul className="flex gap-4">
                {product?.colors?.length > 0 ? product?.colors.map((item, index) => (
                  <li
                    key={index}
                    className={`rounded-full p-3 hover:ring-2 ring-offset-2 ring-black cursor-pointer ${selectedColor === item && "ring-2 ring-offset-2"}`}
                    style={{ backgroundColor: item.hex_code }}
                    onClick={() => setSelectedColor(item)}
                  ></li>
                )) : (
                  <li
                    className={`rounded-full p-3 hover:ring-2 ring-offset-2 ring-black cursor-pointer ring-2`}
                    style={{ backgroundColor: '#ece8dd' }}
                  ></li>
                )}

              </ul>
            </div>

          </div>

          {/* for size */}
          <div className="mb-9">
            <h3 className="uppercase text-sm pb-2 font-semibold">Size</h3>
            <ul className="flex gap-2">
              {product?.sizes?.length > 0 ? product?.sizes.map((size, index) => (
                <li
                  key={index}
                  className={`border border-gray-400 p-1 px-3 text-sm hover:border-black cursor-pointer ${selectedSize === size && "border text-white bg-[black]"
                    }`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size.name}
                </li>
              )) : (
                <li className={`border border-gray-400 p-1 px-3 text-sm hover:border-black cursor-pointer text-white bg-[black]`}>
                  {'Default'}
                </li>
              )}
            </ul>
          </div>

          {/* for qty and add to cart button */}
          <div className="flex gap-2 pb-2">
            <div className="relative w-24" ref={dropdownRef}>
              {/* Input with Dropdown Toggle */}
              <div className="flex items-center border border-black p-2">Qtys:
                <input
                  type="text"
                  className="w-6 text-center outline-none border-none p-0 focus:ring-0"
                  value={quantity}
                  onChange={handleInputChange}
                  onFocus={() => setIsDropdownOpen(false)}
                  style={{
                    appearance: "textfield", // Hide in Firefox
                  }} // Close dropdown when focusing on input
                />
                <button
                  className="ml-auto"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsDropdownOpen((prev) => !prev); // Toggle dropdown
                  }}
                >
                  <GoChevronDown />
                </button>
              </div>

              {/* Dropdown */}
              {isDropdownOpen && (
                <ul
                  className="absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded-md shadow-lg max-h-[20vh] overflow-y-auto"
                >
                  {options.map((option) => (
                    <li
                      key={option}
                      className={`p-2 cursor-pointer hover:bg-gray-200 ${quantity === option ? "bg-gray-100 font-bold" : ""
                        }`}
                      onClick={() => handleOptionSelect(option)}
                    >
                      {option}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <button onClick={handleAddToCart} className="p-2 border border-black bg-black text-white font-medium w-full capitalize">
              add to cart
            </button>
          </div>
          <Link href={route('productDetail', product.slug)}>
            <button className="flex items-center gap-1 border-b border-black pb-px mt-6 text-sm font-medium">View full details<HiArrowUpRight className="text-xs" /></button>
          </Link>
        </div>

        <button className="absolute -top-3 -right-3 rounded-full bg-white text-3xl font-bold" onClick={onClose}>
          <SlClose />
        </button>

      </motion.div>
    </div>
  );
};

export default QuickView;
