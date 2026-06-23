import React, { useState, useContext, useEffect, useRef } from "react";
import Product from "../Data/Product.json";
import { GoChevronDown, GoDotFill } from "react-icons/go";
import { IoIosHeartEmpty } from "react-icons/io";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import Review from "../Components/ForProductDetail/Review";
import Recomended from "../Components/ForProductDetail/Recomended";
import { AnimatePresence, motion } from "framer-motion";
import ShippingReturn from "../Components/ForProductDetail/ShippingReturn";
import ScrollDescription from "../Components/ForProductDetail/ScrollDescription";
import { Link, router } from "@inertiajs/react";
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import toast from "react-hot-toast";

const ProductDetail = ({ product, colors, sizes, recommendations }) => {

  // Initialize mainImage with the first image in the array or fallback to the single image property
  const [mainImage, setMainImage] = useState(product?.image && product.image.length > 0 ? product.image[0] : product?.image // Fallback to the main image property
  );

  // State for selected options
  const [selectedColor, setSelectedColor] = useState(null); // Color state
  const [selectedSize, setSelectedSize] = useState(null); // Size state
  const [quantity, setQuantity] = useState(1); // Quantity state
  const [isShippingVisible, setIsShippingVisible] = useState(true);
  const [isDescVisible, setIsDescVisible] = useState(false);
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


  if (!product) {
    return (
      <div className="container text-center pt-16">
        <h2 className="pb-4 text-2xl font-semibold">Product not found</h2>
        <Link href="/shop">
          <button className="bg-black text-white p-2 px-5 ">
            Back to Shop
          </button>
        </Link>
      </div>
    );
  }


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

  // Handle adding to cart
  const handleAddToCart = () => {
    if (product.has_variant && (!selectedColor || !selectedSize)) {
      toast.error("Please select a color and size."); // Display toast error message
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
    try {

      const response = await fetch(`/api/check_product_stock?product=${product?.key}&color=${selectedColor?.id}&size=${selectedSize?.id}`);

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      setVariantCheckResponse(data);
      if (data.price) {
        setSelectedVariantPrice(data.price);
      } else {
        setSelectedVariantPrice(data.message);
      }
    } catch (error) {
      toast.error("Failed to check product stock: " + error.message);

    }
  }



  // Handle adding to wishlist
  const addToWishlist = (productKey) => {

    router.post(route('wishlist.store'), { key: productKey }, {
      preserveScroll: true,
      onError: () => {
        handleError(error);
      }
    })
  }

  // Toggle the visibility of the shipping information
  const toggleShippingVisibility = () => {
    setIsShippingVisible(!isShippingVisible);
  };

  const toggleDescVissibility = () => {
    setIsDescVisible(!isDescVisible);
  }

  useEffect(() => {
    if (selectedColor !== null && selectedSize !== null) {
      console.log("Dasds");

      checkProductStock();
    }
  }, [selectedColor, selectedSize])

  useEffect(() => {
    if (!product.has_variant) {
      console.log("Dasdas");
      checkProductStock();
    }

  }, [product])

  return (
    <>
      <GuestLayout>
        <div className="container md:flex py-6 md:py-14 pb-16 gap-20 px-4 md:px-0">
          <div className="md:flex lg:flex-row flex flex-col-reverse md:w-[60%] md:h-[40rem] gap-5">
            <div className="flex lg:flex-col mr-4 gap-5">
              {/* Assuming product.images is an array of image URLs */}
              {product?.image &&
                product?.image.map((img, index) => (
                  <img
                    key={index}
                    src={images[0] ? `/images/${images[0]}` : '/placeholder/880x880.jpg'}
                    className="size-28 mb-2 cursor-pointer border border-gray-300 object-cover"
                    onClick={() => setMainImage(img)} // Change main image on click
                  />
                ))}
            </div>

            {/* Main Product Image */}
            <div className="w-full h-[50vh] md:h-auto border border-gray-300 rounded">
              <img
                src={product.images[0] ? `/images/${product.images[0]}` : '/placeholder/880x880.jpg'}
                alt={product?.name}
                className="w-full h-full mx-auto md:object-cover object-contain"
              />
            </div>
          </div>

          <div className="md:w-[40%] mt-12 md:mt-0">
            <h3 className="text-sm">Sku: {product?.sku}</h3>
            <h2 className="text-3xl font-medium py-3">{product?.name}</h2>
            <div className="flex gap-4 items-center border-b pb-4 mb-2">
              {selectedVariantPrice ? (
                isNumeric(selectedVariantPrice) ? (
                  <div className="flex items-center gap-6">
                    {/* Original price (strikethrough) only if there's a discount */}
                    {product.discount_percent > 0 ? (
                      <>
                        <p className="text-xl font-medium line-through pt-2 pb-6">
                          Rs {parseFloat(selectedVariantPrice).toFixed(2)}
                          {/* Discounted price in red */}
                        </p>
                        <p className="text-3xl font-medium text-red-600 pt-2 pb-6">
                          Rs {(selectedVariantPrice - (selectedVariantPrice * product.discount_percent) / 100).toFixed(2)}
                        </p></>
                    ) : (
                      <p className="font-semibold text-red-500 text-2xl">
                        Rs {(selectedVariantPrice - (selectedVariantPrice * product.discount_percent) / 100).toFixed(2)}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-6">
                    <p className="text-xl font-medium pt-2 pb-6">
                      {selectedVariantPrice}
                    </p>
                  </div>
                )
              ) : (
                <div className="flex items-center gap-6">
                  {/* Original price (strikethrough) only if there's a discount */}
                  {product.discount_percent > 0 ? (
                    <>
                      <p className="text-xl font-medium line-through pt-2 pb-6">
                        Rs {product?.price}
                      </p>
                      <p className="text-3xl font-medium text-red-600 pt-2 pb-6">
                        Rs {product?.price_after_discount}
                      </p>
                    </>
                  ) :
                    (<>
                      <p className="font-semibold text-red-500 text-2xl">
                        Rs {product?.price}
                      </p>
                    </>)}
                </div>
              )}
              {/* {product?.price_after_discount !== product?.price ? (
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
              )} */}
            </div>

            <div className="text-right p-1">
              <button onClick={() => addToWishlist(product?.key)} className="text-xl">
                <IoIosHeartEmpty className="hover:text-[red] fill-red-500 overflow-hidden" />
              </button>
            </div>

            <div className="mb-8">
              <div className="flex items-center justify-between w-full pb-4">

                <h3 className="uppercase text-sm pb-4 font-semibold">Color</h3>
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
              <ul className="flex gap-5">
                {colors.length > 0 ? colors.map((item, index) => (
                  <li
                    key={index}
                    className={`rounded-full p-5 hover:ring-2 ring-offset-2 ring-black cursor-pointer ${selectedColor === item && "ring-2 ring-offset-2"}`}
                    style={{ backgroundColor: item.hex_code }}
                    onClick={() => setSelectedColor(item)}
                  ></li>
                )) : (
                  <li
                    className={`rounded-full p-5 hover:ring-2 ring-offset-2 ring-black cursor-pointer ring-2 `}
                    style={{ backgroundColor: '#ece8dd' }}
                  ></li>
                )}

              </ul>
            </div>

            <div className="mb-12">
              <h3 className="uppercase text-sm pb-2 font-semibold">Size</h3>
              <ul className="flex gap-2">
                {sizes.length > 0 ? sizes.map((size, index) => (
                  <li
                    key={index}
                    className={`border border-gray-400 p-2 px-4 text-sm hover:border-black cursor-pointer ${selectedSize === size && "border text-white bg-[black]"
                      }`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size.name}
                  </li>
                )) : (
                  <li
                    className={`border border-gray-400 p-2 px-4 text-sm hover:border-black cursor-pointer text-white bg-[black]`}
                  >
                    {"Default"}
                  </li>
                )}
              </ul>
            </div>

            <div className="flex gap-2 pb-2">
              <div className="relative w-24" ref={dropdownRef}>
                {/* Input with Dropdown Toggle */}
                <div className="flex items-center border border-black p-2">Qty:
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
            <button className="p-2 border border-black w-full capitalize font-medium">
              Checkout
            </button>

            <div className="mt-8">
              <div onClick={toggleDescVissibility} className="flex border-b border-gray-300 pb-2 justify-between">
                <button className="flex items-center uppercase text-sm font-semibold ">
                  <img src="/frontend/images/productDetail/detail.svg" className="size-8" />
                  Description
                </button>
                <button>
                  {isDescVisible ? <AiOutlineMinus /> : <AiOutlinePlus />} {/* Toggle icon */}
                </button>

              </div>
              <AnimatePresence>
                {isDescVisible && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden bg-gray-100 p-4 mt-2 border border-gray-200 mb-8"
                  >
                    {product.specification.length > 0 && product.specification.map((item) => (
                      <div className="flex justify-between w-[70%]">
                        <h2 className="font-medium w-[30%]">{item.key}:</h2>
                        <h2>{item.value}</h2>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* <div onClick={toggleShippingVisibility} className="flex border-b border-gray-300 pb-2 justify-between mt-5">
                <button className="flex items-center uppercase text-sm font-semibold gap-2">
                  <img src="/frontend/images/productDetail/shipping.svg" className="size-6 ml-1" />
                  shipping & returns
                </button>
                <button>
                  <AiOutlinePlus />
                </button>
              </div> */}

              {/* Slide-down content for Shipping & Returns */}
              {/* <AnimatePresence>
                {isShippingVisible && (
                  <ShippingReturn />
                )}
              </AnimatePresence> */}


            </div>
          </div>
        </div>

        {product && (
          <>
            <ScrollDescription product={product} handleAddToCart={handleAddToCart} selectedVariantPrice={selectedVariantPrice} isNumeric={isNumeric}/>
            <Review product={product} />
          </>
        )}
        {recommendations.length > 0 && (

          <Recomended recommendations={recommendations} />
        )}
      </GuestLayout>
    </>
  );
};

export default ProductDetail;