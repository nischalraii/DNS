import React from "react";
// import SubMenu from "../../Components/ForDashboard/SubMenu";
import { FiShoppingBag } from "react-icons/fi";
import { BsArrowRight } from "react-icons/bs";
import { Link, router, usePage } from '@inertiajs/react';
import { GoArrowRight } from "react-icons/go";
import AddressModel from "../../Components/ForMyAccount/AddressBookDashboard";
import { IoLogOutOutline } from "react-icons/io5";
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import { PiNotePencilLight } from "react-icons/pi";
import OrderView from "../../Components/ForMyAccount/OrderView";

const MyAccount = ({ addresses, orders }) => {
  const customer = usePage().props.auth.customer

  const count = usePage().props.count;

  const handleLogout = () => {
    router.post(route('logout'));
  }

  return (
    <>
      <GuestLayout>
        {/* <SubMenu /> */}
        {/* <div className='container text-center mt-14'>
          <h2 className='text-3xl font-semibold pb-3'>Hello User!</h2>
          <img src="/images/dashboard/welcomeUser.jpg" alt="" className='w-[80%] md:w-[30%] mx-auto' />
          <p className='md:w-[65%] mx-auto'>From your account dashboard you can view your recent orders, manage your shipping and billing address, and edit your account details. Please navigate through submenu above.</p>
     </div> */}
        <div className="container py-5 md:py-7 flex justify-end px-4 md:px-0">
          <button className="flex items-center gap-1 p-2 px-4 rounded-full border border-black" onClick={handleLogout}>Logout <IoLogOutOutline className="text-xl" /></button>
        </div>
        <div className="container px-4 md:px-0">
          <div className="md:flex gap-5 mb-5">

            <div className="flex-1 mb-5 md:mb-0">
              <Link href={route('userInfo')}>
                <div className="border-black flex gap-4 border bg-black text-white p-7 rounded-xl h-full relative group">
                  <div>
                    <img src={customer?.image?`/images/${customer.image}`: '/placeholder/no-user.webp'} className="text-5xl w-32 aspect-[3/3] object-cover bg-gray-200 rounded-2xl text-black p-2 mt-1" />
                  </div>
                  <div>
                    <h2 className="text-3xl pb-2 font-medium">
                      Welcome, {customer.full_name}
                    </h2>
                    <p>
                      Here are your details from your online store. You can change
                      and edit your profile here!
                    </p>
                  </div>
                  <button className="absolute top-3 right-4 group-hover:border-b flex items-center gap-1 font-medium">
                    Edit <GoArrowRight />
                  </button>
                </div>
              </Link>
            </div>

            <div className="flex-1">
              <div className="flex gap-5 h-full">

                <div className="border border-black  hover:bg-black hover:text-white duration-200 rounded-xl text-center p-4 md:p-6 flex-1 relative">
                  <Link href="/cart">
                    <i>
                      <FiShoppingBag className="stroke-1 text-4xl mx-auto" />
                    </i>
                    <h2 className="text-xl font-medium pt-2">Cart</h2>
                    <p>You have {count.cart} items on cart</p>
                    <button className="absolute top-2 right-3">
                      <BsArrowRight className="text-2xl" />
                    </button>
                  </Link>
                </div>

                <div className="border border-black  hover:bg-black hover:text-white duration-200 rounded-xl text-center p-4 md:p-6 flex-1 relative">
                  <Link href={route('review')}>
                    <i>
                      <PiNotePencilLight className="text-4xl mx-auto" />
                    </i>
                    <h2 className="text-xl font-medium pt-2">Review</h2>
                    <p>View your review page here.</p>
                    <button className="absolute top-2 right-3">
                      <BsArrowRight className="text-2xl" />
                    </button>
                  </Link>
                </div>
              </div>
            </div>

          </div>

          <div className="md:flex gap-5">

            <div className="md:w-[60%] mb-5 md:mb-0">
              <OrderView orders={orders} />
            </div>

            <div className="md:w-[40%]">
              <AddressModel addresses={addresses} />
            </div>

          </div>

        </div>
      </GuestLayout>
    </>
  );
};

export default MyAccount;
