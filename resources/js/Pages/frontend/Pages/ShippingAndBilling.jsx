import React, { useContext, useEffect, useState } from "react";
import { CartContext } from "../Context/CartContext";
import ShippingComp from "@/Pages/frontend/Components/ForShipping/ShippingComp";
import PaymentInfo from "../Components/ForShipping/PaymentInfo";
import { Link, router, usePage } from '@inertiajs/react';
import RegisterShipping from "@/Pages/frontend/Components/ForShipping/RegisterShipping";
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import CartComp from "../Components/ForCart/CartComp";
import { handleError } from "@/Components/HandleToast";
import AddressesModal from "../Components/ForShipping/AddressesModal";
import toast from "react-hot-toast";
import { useDebouncedCallback } from "use-debounce";

const ShippingAndBilling = ({ cartItems, cartCount, addresses, selected }) => {
  const customer = usePage().props.auth.customer

  const [shippingAddress, setShippingAddress] = useState(
    customer ? addresses.find((address) => address.type === "home") : null
  );
  const [billingAddress, setBillingAddress] = useState(
    customer ? addresses.find((address) => address.type === "home") : null
  );

  const [inputVoucher, setInputVoucher] = useState('');
  const [displayCode, setDisplayCode] = useState(null);

  const [voucher, setVoucher] = useState(null);

  const fetchVoucher = async () => {
    if (inputVoucher !== "") {

      try {
        const response = await fetch(`/api/vouchers/${inputVoucher}`);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setVoucher(result.data);
      } catch (error) {
        handleError(error);
      }
    }
  };

  const debouncedFetchedVoucher = useDebouncedCallback((inputVoucher) => {
    fetchVoucher();
  }, 500); // 500ms debounce time

  const removeFromCart = (key) => {

    router.post(route('cart.destroy'), {
      _method: "DELETE",
      key: key,
    }, {
      onError: (error) => {
        handleError(error)
      }
    })
  }

  const updateCartItemQuantity = (key, quantity) => {
    console.log("DASdasd");
    
    router.post(route('cart.update'), {
      _method: "PUT",
      quantity: quantity,
      key: key
    }, {
      preserveScroll: true,
      onError: (error) => {
        handleError(error);
      }
    })

  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!shippingAddress) {
      toast.error('Shipping address is required to place order')
      return
    }
    if (!billingAddress) {
      toast.error('Billing address is required to place order')
      return
    }

    router.post(route('order.store'), {
      shippingAddress: shippingAddress,
      billingAddress: billingAddress,
      payment: {
        method: "cod",
      },
      voucher_code: inputVoucher,
    }, {
      preserveScroll: true,
      onError: (error) => {
        handleError(error);
      }
    })
  }

  // Calculate subtotal dynamically
  const subtotal = cartItems.reduce((acc, item) => acc + item.total_price, 0);

  // Set a default shipping charge
  // const shippingCharge = 100;

  const [discount, setDiscount] = useState(0);

  // Calculate grand total
  const grandTotal = subtotal - discount;


  useEffect(() => {
    debouncedFetchedVoucher(inputVoucher);
  }, [inputVoucher]);

  useEffect(() => {
    if (voucher) {
      setDisplayCode(voucher.type === "amount" ? `RS ${voucher.number} OFF` : `${voucher.number}% OFF`);

      if (voucher.type === "amount") {
        setDiscount(voucher.number);
      } else if (voucher.type === "percent") {
        setDiscount(parseInt((voucher.number / 100) * subtotal));
      }
    } else {
      setDisplayCode(null)
      setDiscount(0);
    }

  }, [voucher])

  return (
    <>
      <GuestLayout>
        <div className="container mt-14 gap-14 md:flex px-4 md:px-0">
          <div className="md:w-[60%]">

            <RegisterShipping addresses={addresses} selected={selected} shippingAddress={shippingAddress} billingAddress={billingAddress} setShippingAddress={setShippingAddress} setBillingAddress={setBillingAddress} />

            <div className="border border-gray-300 rounded shadow-md p-4 md:pt-5 md:p-7">
              <h2 className="border-b border-gray-300 pb-2 text-2xl font-medium">
                Shopping Cart
              </h2>
              <div className="grid gap-y-8 mt-8">

                {cartItems.length > 0 && cartItems.map((cartItem, index) => (
                  <CartComp
                    key={index}
                    cartItem={cartItem}
                    removeFromCart={removeFromCart}
                    updateCartItemQuantity={updateCartItemQuantity}
                  />
                ))}
              </div>
            </div>
            {/* <ShippingComp /> */}
            <div className="mt-8">
              <h2 className="font-semibold text-xl mb-5">Payment Info</h2>
              <PaymentInfo />
            </div>
          </div>


          <div className="md:w-[40%] mt-12 md:mt-0">
            <div className="p-8 sticky top-11 border border-gray-300 rounded shadow-md">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-medium mb-2">Items ({cartCount})</h3>
                </div>
              </div>
              <div className="flex justify-between">
                <div>
                  <h3 className="font-medium mb-2">Subtotal</h3>
                </div>
                <div>
                  <h3>Rs. {subtotal}</h3>
                </div>
              </div>
              {/* <div className="flex justify-between">
                <div>
                  <h3 className="font-medium">Shipping</h3>
                </div>
                <div>
                  <h3>Rs. {shippingCharge}</h3>
                </div>
              </div> */}
              <hr className="w-full my-4" />
              <div className="my-2 ">
                <p className="font-medium mb-1">Voucher</p>
                <div className="flex items-center border rounded-md border-gray-400 justify-between">
                  <input type="text" className="rounded-md border-none w-[60%]" value={inputVoucher} onChange={e => setInputVoucher(e.target.value.toUpperCase())} placeholder="Eg: EXAMPLE123" />
                  <p className="mr-2 bg-red-200 text-red-600 px-2 rounded-lg">  {inputVoucher !== '' ? (displayCode ?? 'INVALID CODE') : null} </p>
                </div>
              </div>
              <div className="flex justify-between mb-2">
                <div>
                  <h3 className="font-medium">Discount</h3>
                </div>
                <div>
                  <h3>Rs. {discount}</h3>
                </div>
              </div>

              <div className="flex justify-between">
                <div>
                  <h3 className="font-medium">Grand Total</h3>
                </div>
                <div>
                  <h3>Rs. {grandTotal}</h3>
                </div>
              </div>
              <button className="uppercase p-2 w-full bg-black text-white mt-5 rounded" onClick={e => handleSubmit(e)}>
                Place order
              </button>
            </div>
          </div>
        </div>
      </GuestLayout>
    </>
  );
};

export default ShippingAndBilling;
