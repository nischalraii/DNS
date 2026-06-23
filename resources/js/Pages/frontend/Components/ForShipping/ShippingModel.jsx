import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { IoClose } from "react-icons/io5";
import { router, useForm } from "@inertiajs/react";
import { handleError } from "@/Components/HandleToast";

const ShippingModel = ({ isOpen, onClose ,address}) => {


  const { data, setData } = useForm({
    full_name: address?.full_name ||  '',
    country: address?.country||'',
    state: address?.city||'',
    city: address?.city||'',
    address: address?.address||'',
    zip_code: address?.zip_code||'',
    phone_number: address?.phone_number||'',
    type: address?.type||'',
  });

  const handleOutsideClick = (e) => {
    if (e.target.id === "modal-overlay") {
      onClose();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData;
    formData.append("full_name", data.full_name);
    formData.append("country", data.country);
    formData.append("state", data.state);
    formData.append("city", data.city);
    formData.append("address", data.address);
    formData.append("zip_code", data.zip_code);
    formData.append("phone_number", data.phone_number);
    formData.append("type", 'both');

    router.post(route('storeAddress'),formData,{
      onSuccess:()=>{
        window.location.reload();
      },
      onError:(error)=>{
        handleError(error);
      }
    })

  }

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
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4 md:px-0"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-lg shadow-lg w-[90vh] p-7"
        >
          <div className="flex items-center justify-between border-b border-gray-400 pb-4 mb-7">
            <h2>Change Address</h2>
            <button><IoClose onClick={onClose} className="text-2xl" /></button>
          </div>
          <div className="grid">
            <div className="mb-5 w-full">
              <label htmlFor="" className="uppercase text-sm">
                Full Name*
              </label>
              <br />
              <input
                type="text"
                className="p-2 border rounded border-gray-300 w-full"
                value={data.full_name}
                onChange={(e) => setData('full_name', e.target.value)}
              />
            </div>

            <div className="md:flex gap-5 mb-5">
              <div className="md:w-[50%] mb-5 md:mb-auto">
                <label htmlFor="" className="uppercase text-sm">
                  Enter Country*
                </label>
                <br />
                <input
                  type="text"
                  className="p-2 border rounded border-gray-300 w-full"
                  value={data.country}
                  onChange={(e) => setData('country', e.target.value)}
                />
              </div>

              <div className="md:w-[50%] mb-5 md:mb-auto">
                <label htmlFor="" className="uppercase text-sm">
                  Enter State/Province*
                </label>
                <br />
                <input
                  type="text"
                  className="p-2 border rounded border-gray-300 w-full"
                  value={data.state}
                  onChange={(e) => setData('state', e.target.value)}
                />
              </div>
            </div>
            <div className="md:flex gap-5 mb-5">
              <div className="md:w-[50%] mb-5 md:mb-auto">
                <label htmlFor="" className="uppercase text-sm">
                  Enter City*
                </label>
                <br />
                <input
                  type="text"
                  className="p-2 border rounded border-gray-300 w-full"
                  value={data.city}
                  onChange={(e) => setData('city', e.target.value)}
                />
              </div>
              <div className="md:w-[50%] mb-5 md:mb-auto">
                <label htmlFor="" className="uppercase text-sm">
                  Enter Zip Code*
                </label>
                <br />
                <input
                  type="text"
                  className="p-2 border rounded border-gray-300 w-full"
                  value={data.zip_code}
                  onChange={(e) => setData('zip_code', e.target.value)}
                />
              </div>

            </div>
            <div className="mb-5">
              <label htmlFor="" className="uppercase text-sm">
                Enter Address*
              </label>
              <br />
              <input
                type="text"
                className="p-2 border rounded border-gray-300 w-full"
                value={data.address}
                onChange={(e) => setData('address', e.target.value)}
              />
            </div>
            <div className="mb-5">
              <label htmlFor="" className="uppercase text-sm">
                Full Phone*
              </label>
              <br />
              <input
                type="text"
                className="p-2 border rounded border-gray-300 w-full"
                value={data.phone_number}
                onChange={(e) => setData('phone_number', e.target.value)}
              />
            </div>
            <div>
              <button className="bg-black text-white p-2 w-full rounded mt-5" onClick={e => handleSubmit(e)}>
                Submit Change
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default ShippingModel;
