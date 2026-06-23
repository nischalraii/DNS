import React, { useEffect, useState } from "react";
import { GoPlus } from "react-icons/go";
import AddressModel from "../ForAddressBook/AddressModel";
import { router } from "@inertiajs/react";
import { handleError } from "@/Components/HandleToast";

const AddressesModal = ({ addresses, isOpen, onClose, setBilling, setShipping }) => {
  const [isEditAddress, setIsditAddress] = useState(false);


  const toggleEditAddress = () => {
    setIsditAddress(!isEditAddress);
  }

  const handleAddressClick = (address) => {

    if (isOpen === 'shipping') {
      setShipping(address);
    } else if (isOpen === "billing") {
      setBilling(address);
    }
    onClose();
  }

  const handleRemoveAddress = (addressId) => {
    console.log(addressId);

    router.post(route('addresses.destroy'), {
      id: addressId,
      _method: "DELETE",
    }, {
      preserveScroll: true,
      onSuccess: () => {
        setTimeout(() => {
          window.location.reload()
        }, 500)
      },
      onError: (error) => {
        handleError(error);
      }
    })
  }

  const handleOutsideClick = (e) => {
    if (e.target.id === "modal-overlay") {
      onClose();
    }
  };


  useEffect(() => {
    if (isOpen) {
      window.addEventListener("click", handleOutsideClick);
    } else {
      window.removeEventListener("click", handleOutsideClick);
    }
    return () => {
      window.removeEventListener("click", handleOutsideClick);
    };
  }, [isOpen]);


  return (
    <>
      <div
        id="modal-overlay"
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4 md:px-0 "
      >
        <div className="bg-white w-[60vw] p-12 ">
          <h2 className="text-3xl font-bold mb-3 uppercase">Address Book</h2>


          <div className="grid md:grid-cols-2 gap-5 mt-6">
            {addresses.length < 3 && (
              <>
                <div onClick={toggleEditAddress} className="border border-gray-300 hover:border-black p-5 cursor-pointer hover:scale-[1.02] duration-100">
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
                  <div className="border border-black p-5 relative cursor-pointer hover:scale-[1.02] duration-100" onClick={e => handleAddressClick(address)}>
                    <div className="flex justify-between items-center">

                      <h2 className="font-semibold">{address.full_name}</h2>
                      <span className={`badge capitalize text-sm badge-sm px-2 rounded-md text-center flex items-center gap-1 text-white bg-black`}>{address.type}</span>
                    </div>
                    <p className="py-3">
                      {address.address}, {address.city}, {address.state},
                      {address.zip_code}, {address.country} {address.phone_number}
                    </p>
                    {/* <button className="font-medium underline underline-offset-2 mr-3">Edit</button>
                    <button className="font-medium underline underline-offset-2" onClick={e => handleRemoveAddress(address.id)}>Remove</button> */}
                    {/* <button className="absolute -top-2 -right-2 text-3xl bg-white rounded-full"><IoCheckmarkCircleSharp /></button> */}
                  </div>
                </>
              )
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default AddressesModal;
