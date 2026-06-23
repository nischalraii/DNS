import React, { useState } from "react";
import SubMenu from "../../Components/ForDashboard/SubMenu";
import { GoPlus } from "react-icons/go";
import AddressModel from "../../Components/ForAddressBook/AddressModel";
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import { router } from "@inertiajs/react";
import { handleError } from "@/Components/HandleToast";

const AddressBook = ({ addresses, isOpen, onClose }) => {
  const [isEditAddress, setIsditAddress] = useState(false);

  const toggleEditAddress = () => {
    setIsditAddress(!isEditAddress);
  }

  const handleRemoveAddress = (addressId) => {
    console.log(addressId);

    router.post(route('addresses.destroy'),{
      id: addressId,
      _method:"DELETE",
    },{
      preserveScroll:true,
      onError:(error)=>{
        handleError(error);
      }
    })
  }


  return (
    <>
      <GuestLayout>
        <SubMenu />
        <div className="container mt-16 border border-gray-200 shadow rounded-lg p-8 lg:w-[60%]">
          <h2 className="text-3xl font-bold mb-3 uppercase">Address Book</h2>
          <p className="mb-8">
            Feel free to edit any of your address details below so your account is
            up to date.
          </p>

          <div className="grid md:grid-cols-2 gap-5">
            {addresses.length < 3 && (
              <>
                <div onClick={toggleEditAddress} className="border border-gray-300 hover:border-black p-5 cursor-pointer">
                  <h3 className="pb-20">New Address</h3>
                  <i>
                    <GoPlus className="text-4xl" />
                  </i>
                </div>

              </>
            )}

            <AddressModel
              isOpen={isEditAddress}
              toggleEditAddress={toggleEditAddress}
            />

            {addresses.length > 0 && addresses.map((address) => {
              return (
                <>
                  <div className="border border-black p-5 relative">
                    <div className="flex justify-between items-center">

                      <h2 className="font-semibold">{address.full_name}</h2>
                      <span className={`badge capitalize text-sm badge-sm px-2 rounded-md text-center flex items-center gap-1 text-white bg-black`}>{address.type}</span>
                    </div>
                    <p className="py-3">
                      {address.address}, {address.city}, {address.state},
                      {address.zip_code}, {address.country} {address.phone_number}
                    </p>
                    <button className="font-medium underline underline-offset-2 mr-3">Edit</button>
                    <button className="font-medium underline underline-offset-2" onClick={e=>handleRemoveAddress(address.id)}>Remove</button>
                    {/* <button className="absolute -top-2 -right-2 text-3xl bg-white rounded-full"><IoCheckmarkCircleSharp /></button> */}
                  </div>
                </>
              )
            })}
          </div>
        </div>
      </GuestLayout>
    </>
  );
};

export default AddressBook;
