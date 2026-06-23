import React, { useState } from "react";
import SubMenu from "../../Components/ForDashboard/SubMenu";
import UserDetailModel from "../../Components/ForUserInfo/UserDetailModel";
import LoginDetailModel from "../../Components/ForUserInfo/LoginDetailModel";
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import { usePage } from "@inertiajs/react";

const UserInfo = () => {
  const customer = usePage().props.auth.customer;

  const [isEditUserDetail, setIsEditUserDetail] = useState(false);
  const [isEditLogin, setIsEditLogin] = useState(false);

  const toggleEditLogin = () => {
    setIsEditLogin(!isEditLogin);
  }
  console.log(customer);
  

  const toggleEditUserDetail = () => {
    setIsEditUserDetail(!isEditUserDetail);
  };

  return (
    <>
      <GuestLayout>
        <SubMenu />
        <div className="container mt-16 border border-gray-200 shadow rounded-lg p-8 md:w-[70%] lg:w-[50%]">
          <h2 className="text-3xl font-bold mb-3 uppercase">My Details</h2>
          <p>Feel free to edit any of your details below so your account is up to date.</p>
          <div className="uppercase my-12">
            <h2 className="text-2xl font-bold mb-3">Details</h2>
            <div className="flex items-center gap-8">
              <div className="relative">
                <img src={customer?.image?`/images/${customer.image}`:'/placeholder/no-user.webp'} alt="Alt Image" className="w-32 h-32 object-cover rounded-full" />
                {/* <div className="absolute -top-3 -right-5">
                  <FaX className="text-2xl bg-black/50 backdrop-blur-lg text-white p-1.5 rounded-md cursor-pointer"/>
                </div> */}
              </div>
              <div className="leading-8">
                <h3>{customer.full_name}</h3>
                <h3>{customer.phone_number}</h3>
                {/* <h3>Gender</h3> */}
                <button onClick={toggleEditUserDetail} className="font-semibold underline underline-offset-2">Edit</button>
                <UserDetailModel
                  isOpen={isEditUserDetail}
                  toggleEditUserDetail={toggleEditUserDetail}
                  customer={customer}
                />
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold mb-3 uppercase">Login Details</h2>
            <div className="leading-8">
              <h3>{customer.email}</h3>
              <h3>********</h3>
              <button onClick={toggleEditLogin} className="font-semibold underline underline-offset-2">Edit</button>
              <LoginDetailModel
                isOpen={isEditLogin}
                toggleEditLogin={toggleEditLogin}
                customer={customer}
              />
            </div>
          </div>
        </div>
      </GuestLayout>
    </>
  );
};

export default UserInfo;
