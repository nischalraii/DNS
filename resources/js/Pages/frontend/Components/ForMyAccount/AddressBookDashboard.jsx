import React, { useState } from "react";
import { GoArrowRight, GoPlus } from "react-icons/go";
import { Link } from '@inertiajs/react';
import AddressModel from "../ForAddressBook/AddressModel";

const AddressModelDashboard = ({ addresses }) => {
  const [isEditAddress, setIsditAddress] = useState(false);

  const toggleEditAddress = () => {
    setIsditAddress(!isEditAddress);
  }

  return (
    <>
      <div className="border border-black rounded-xl h-full p-6">
        <div className="flex border-b border-gray-300 pb-3 mb-5 justify-between">
          <h2 className="text-xl uppercase font-semibold ">Address Book</h2>
          <Link href="/user_address">
            <button className="flex items-center gap-1 font-medium hover:border-b border-black">
              View & Edit <GoArrowRight />
            </button>
          </Link>
        </div>

        <div>
          {addresses.map((address, index) => (
            <>
              <div className="border border-black bg-white p-5 mt-7 relative rounded-xl ">
                <div className="flex justify-between items-center">

                  <h2 className="font-semibold">{address.full_name}</h2>
                  <span className={`badge capitalize text-sm badge-sm px-2 rounded-md text-center flex items-center gap-1 text-white bg-black`}>{address.type}</span>
                </div>
                <p className="py-3">
                  {address.address}, {address.city}, {address.state},
                  {address.zip_code}, {address.country} {address.phone_number}
                </p>
                {/* <button className="font-medium underline underline-offset-2 mr-3">Edit</button>
                <button className="font-medium underline underline-offset-2">Remove</button> */}
                {/* <button className="absolute -top-2 -right-2 text-3xl bg-white rounded-full"><IoCheckmarkCircleSharp /></button> */}
              </div>

            </>
          ))}

          {addresses.length < 3 && (
            <>
              <div className="flex justify-between border border-black bg-black text-white rounded-xl p-3 items-center mt-5 ">
                <div className="cursor-pointer flex justify-between w-full" onClick={toggleEditAddress}>
                  <h2 className="font-medium text-lg">New Address</h2>
                  <button><GoPlus className="text-3xl" /></button>
                </div>
                <AddressModel
                  isOpen={isEditAddress}
                  toggleEditAddress={toggleEditAddress}
                />
              </div>
            </>
          )}

          {/* <div onClick={toggleEditAddress} className="border border-gray-300 bg-black text-white rounded-xl hover:border-black p-5 mt-8">
          <h3 className="pb-5">New Address</h3>
          <i>
            <GoPlus className="text-4xl" />
          </i>
        </div> */}

        </div>
      </div>
    </>
  );
};

export default AddressModelDashboard;
