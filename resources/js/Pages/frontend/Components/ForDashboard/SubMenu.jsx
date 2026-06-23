import { Link, router } from '@inertiajs/react';
import React from 'react';
import { IoLogOutOutline } from "react-icons/io5";

const SubMenu = () => {

  const handleLogout = () => {
    router.post(route('logout'));
  }

  return (
    <div className='border-b border-gray-200 py-4'>
      <div className='container flex justify-between items-center'>
        <div className='flex gap-4 md:gap-8 overflow-x-scroll md:overflow-auto flex-wrap relative ml-3 md:ml-0'>
          <Link href={route('userInfo')}>
            <button
              className={`p-1 px-4 bg-gray-100 hover:bg-gray-300 duration-200 rounded-xl ${window.location.pathname === "/user_info" ? "bg-gray-500 text-white hover:bg-gray-500 hover:text-white" : ""
                }`}
            >
              Personal Information
            </button>
          </Link>

          <Link href={route('userAddress')}>
            <button
              className={`p-1 px-4 bg-gray-100 hover:bg-gray-300 duration-200 rounded-xl ${window.location.pathname === "/user_address" ? "bg-gray-500 text-white hover:bg-gray-500 hover:text-white" : ""
                }`}
            >
              Address Book
            </button>
          </Link>

          <Link href={route('allOrders')}>
            <button
              className={`p-1 px-4 bg-gray-100 hover:bg-gray-300 duration-200 rounded-xl ${window.location.pathname === "/all_orders" ? "bg-gray-500 text-white hover:bg-gray-500 hover:text-white" : ""
                }`}
            >
              Order History
            </button>
          </Link>

          {/* <Link href={route('wishlist')}>
            <button
              className={`p-1 px-4 bg-gray-100 hover:bg-gray-300 duration-200 rounded-xl ${window.location.pathname === "/order-detail" ? "bg-gray-500 text-white hover:bg-gray-500 hover:text-white" : ""
                }`}
            >
              Wishlist
            </button>
          </Link> */}
          <Link href={route('review')}>
            <button
              className={`p-1 px-4 bg-gray-100 hover:bg-gray-300 duration-200 rounded-xl ${window.location.pathname === "/review" ? "bg-gray-500 text-white hover:bg-gray-500 hover:text-white" : ""
                }`}
            >
              Review
            </button>
          </Link>
          <Link href="/" className='md:hidden'>
            <button className='flex items-center gap-1 p-2'>
              Logout <IoLogOutOutline className='text-xl' />
            </button>
          </Link>
        </div>

        <div className='hidden md:block'>
            <button className='flex items-center gap-1' onClick={handleLogout}>
              Logout <IoLogOutOutline className='text-xl' />
            </button>
        </div>
      </div>
    </div>
  );
};

export default SubMenu;
