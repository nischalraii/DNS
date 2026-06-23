import React, { useEffect, useState } from "react";
import { BsTelephone } from "react-icons/bs";
import { GrMapLocation } from "react-icons/gr";
import { LiaEditSolid } from "react-icons/lia";
import ShippingModel from "./ShippingModel";
import { usePage } from "@inertiajs/react";
import { GoPlusCircle } from "react-icons/go";
import AddressesModal from "./AddressesModal";

const RegisterShipping = ({ addresses, selected, shippingAddress, setShippingAddress, billingAddress, setBillingAddress }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  const customer = usePage().props.auth.customer

  // Function to open the modal
  const openModal = () => {
    setIsModalOpen(true);
  };

  // Function to close the modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Function to open the modal
  const openAddressModal = (open = false) => {
    setIsAddressModalOpen(open);
  };


  // Function to close the modal
  const closeAddressModal = () => {
    setIsAddressModalOpen(false);
  };

  const handleBothAddress = (address) => {
    setShippingAddress(address)
  }

  useEffect(() => {
    if ((selected && selected['type'] === 'both')) {
      setShippingAddress(selected);
      setBillingAddress(selected);
    }
  }, [])


  return (
    <>
      <div className="pb-8 text-sm ">
        <h2 className="font-semibold text-xl mb-5">Deliver/Billing</h2>
        {customer ? (
          <>
            <div className="border border-gray-300 rounded-lg flex items-center">
              <div className="flex-1 p-6 relative">
                <div className="flex items-center pb-3 gap-3">
                  <h2 className="font-medium">Deliver To</h2>
                  <p className="uppercase text-green-500 p-0.5 px-3 bg-green-200 rounded-full">
                    Shipping
                  </p>
                </div>
                {shippingAddress && (
                  <>
                    <div>
                      <ul className="leading-7">
                        <li>
                          <span className="font-medium">Name:</span> {shippingAddress.full_name}
                        </li>
                        <li className="flex items-center gap-2">
                          <BsTelephone /> {shippingAddress.phone_number}
                        </li>
                        <li className="flex items-center gap-2">
                          <GrMapLocation /> {shippingAddress.address}, {shippingAddress.city}, {shippingAddress.state} {shippingAddress.country}
                        </li>
                      </ul>
                    </div>
                  </>
                )}
                <div>
                  <button onClick={e => openAddressModal('shipping')} className="absolute top-4 right-4 flex items-center gap-1 duration-300 hover:bg-gray-100 rounded-full p-0.5 px-2">
                    <LiaEditSolid />
                    Change
                  </button>
                </div>
              </div>{" "}
              <hr className="h-32 bg-gray-300 w-0.5 my-4" />
              <div className="flex-1 p-6 relative">
                <div className="flex items-center pb-3 gap-3">
                  <h2 className="font-medium">Bill To</h2>
                  <p className="uppercase text-sky-500 p-0.5 px-3 bg-sky-200 rounded-full">
                    Billing
                  </p>
                </div>
                {billingAddress && (
                  <>
                    <div>
                      <ul className="leading-7">
                        <li>
                          <span className="font-medium">Name:</span> {billingAddress.full_name}
                        </li>
                        <li className="flex items-center gap-2">
                          <BsTelephone /> {billingAddress.phone_number}
                        </li>
                        <li className="flex items-center gap-2">
                          <GrMapLocation /> {billingAddress.address}, {billingAddress.city}, {billingAddress.state} {billingAddress.couontry}
                        </li>
                      </ul>
                    </div>
                  </>
                )}
                <div>
                  <button onClick={e => openAddressModal('billing')} className="absolute top-4 right-4 flex items-center gap-1 duration-300 hover:bg-gray-100 rounded-full p-0.5 px-2">
                    <LiaEditSolid />
                    Change
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>

            {shippingAddress && billingAddress ? (
              <>
                <div className="border border-gray-300 rounded-lg flex items-center">
                  <div className="flex-1 p-6 relative">
                    <div className="flex items-center pb-3 gap-3">
                      <h2 className="font-medium">Deliver To</h2>
                      <p className="uppercase text-green-500 p-0.5 px-3 bg-green-200 rounded-full">
                        Shipping
                      </p>
                    </div>
                    {shippingAddress && (
                      <>
                        <div>
                          <ul className="leading-7">
                            <li>
                              <span className="font-medium">Name:</span> {shippingAddress.full_name}
                            </li>
                            <li className="flex items-center gap-2">
                              <BsTelephone /> {shippingAddress.phone_number}
                            </li>
                            <li className="flex items-center gap-2">
                              <GrMapLocation /> {shippingAddress.address}, {shippingAddress.city}, {shippingAddress.state} {shippingAddress.country}
                            </li>
                          </ul>
                        </div>
                      </>
                    )}
                    <div>
                      <button onClick={e => customer? openAddressModal('shipping'): openModal(e)} className="absolute top-4 right-4 flex items-center gap-1 duration-300 hover:bg-gray-100 rounded-full p-0.5 px-2">
                        <LiaEditSolid />
                        Change
                      </button>
                    </div>
                  </div>{" "}
                  <hr className="h-32 bg-gray-300 w-0.5 my-4" />
                  <div className="flex-1 p-6 relative">
                    <div className="flex items-center pb-3 gap-3">
                      <h2 className="font-medium">Bill To</h2>
                      <p className="uppercase text-sky-500 p-0.5 px-3 bg-sky-200 rounded-full">
                        Billing
                      </p>
                    </div>
                    {billingAddress && (
                      <>
                        <div>
                          <ul className="leading-7">
                            <li>
                              <span className="font-medium">Name:</span> {billingAddress.full_name}
                            </li>
                            <li className="flex items-center gap-2">
                              <BsTelephone /> {billingAddress.phone_number}
                            </li>
                            <li className="flex items-center gap-2">
                              <GrMapLocation /> {billingAddress.address}, {billingAddress.city}, {billingAddress.state} {billingAddress.couontry}
                            </li>
                          </ul>
                        </div>
                      </>
                    )}
                    <div>
                      <button onClick={e => customer ? openAddressModal('billing') : openModal(e)} className="absolute top-4 right-4 flex items-center gap-1 duration-300 hover:bg-gray-100 rounded-full p-0.5 px-2">
                        <LiaEditSolid />
                        Change
                      </button>
                    </div>
                  </div>
                </div>

              </>
            ) : (
              <>
                <div className="border border-gray-300 rounded-sm flex items-center cursor-pointer shadow-md" onClick={openModal}>
                  <div className="flex-1 p-3 relative">
                    <div className="flex items-center gap-3 text-xl justify-center">
                      <GoPlusCircle size={25} />
                      Add New Address
                    </div>
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>

      {isModalOpen && <ShippingModel isOpen={isModalOpen} onClose={closeModal} address={shippingAddress}/>}
      {isAddressModalOpen && <AddressesModal addresses={addresses} isOpen={isAddressModalOpen} onClose={closeAddressModal} setBilling={setBillingAddress} setShipping={setShippingAddress} />}
    </>
  );
};

export default RegisterShipping;
