import React, { useRef, useEffect } from 'react';
import { BsArrowRight } from "react-icons/bs";
import { SlClose } from "react-icons/sl";
import { motion } from "framer-motion";
import { router, useForm } from '@inertiajs/react';
import { handleError } from '@/Components/HandleToast';

const AddressModel = ({ isOpen, toggleEditAddress }) => {

  const { data, setData } = useForm({
    full_name: '',
    country: '',
    state: '',
    city: '',
    address: '',
    zip_code: '',
    phone_number: '',
    type: '',
  })
  const modalRef = useRef(null);

  const handleClickOutside = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      toggleEditAddress();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData
    formData.append('full_name', data.full_name);
    formData.append('country', data.country);
    formData.append('state', data.state);
    formData.append('city', data.city);
    formData.append('address', data.address);
    formData.append('zip_code', data.zip_code);
    formData.append('phone_number', data.phone_number);
    formData.append('type', data.type);

    router.post(route('addresses.store'), formData, {
      preserveScroll: true,
      onSuccess: () => {
        toggleEditAddress()
      },
      onError: (error) => {
        handleError(error);
      }
    })
  }

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div className='fixed inset-0 flex items-center justify-center z-20 bg-black bg-opacity-50 px-4 md:px-0'>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className='bg-white text-black p-6 rounded-lg shadow-lg w-full max-w-screen-md relative' ref={modalRef}>
          <h2 className='text-2xl font-bold mb-6'>Edit Your Details</h2>
          <form>
            <div className='mb-5'>
              <label className='text-sm font-semibold'>Full Name</label>
              <input
                type='text'
                className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black focus:ring-0 '
                placeholder='Enter full name'
                value={data.full_name}
                onChange={(e) => setData('full_name', e.target.value)}

              />
            </div>

            <div className='flex mb-5 gap-5'>
              <div className='w-full'>
                <label className='text-sm font-semibold'>Enter Country</label>
                <input
                  type='text'
                  className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black focus:ring-0'
                  placeholder='Enter country'
                  value={data.country}
                  onChange={(e) => setData('country', e.target.value)}
                />
              </div>

              <div className='w-full'>
                <label className='text-sm font-semibold'>Enter State/Province</label>
                <input
                  type='text'
                  className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black focus:ring-0'
                  placeholder='Enter state/province'
                  value={data.state}
                  onChange={(e) => setData('state', e.target.value)}
                />
              </div>
            </div>

            <div className='flex mb-5 gap-5'>
              <div className='w-full'>
                <label className='text-sm font-semibold'>Enter City</label>
                <input
                  type='text'
                  className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black focus:ring-0'
                  placeholder='Enter city'
                  value={data.city}
                  onChange={(e) => setData('city', e.target.value)}
                />
              </div>
              <div className='w-full'>
                <label className='text-sm font-semibold'>Enter Zip Code</label>
                <input
                  type='text'
                  className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black focus:ring-0'
                  placeholder='Enter zip code'
                  value={data.zip_code}
                  onChange={(e) => setData('zip_code', e.target.value)}
                />
              </div>
            </div>

            <div className='mb-5'>
              <label className='text-sm font-semibold'>Enter Address</label>
              <input
                type='text'
                className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black ring-0 focus:ring-0'
                placeholder='Enter address'
                value={data.address}
                onChange={(e) => setData('address', e.target.value)}
              />
            </div>

            <div className='mb-10 flex gap-5'>
              <div className='w-full'>
                <label className='text-sm font-semibold'>Phone</label>
                <input
                  type='text'
                  className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black focus:ring-0'
                  placeholder='Enter phone'
                  value={data.phone_number}
                  onChange={(e) => setData('phone_number', e.target.value)}
                />
              </div>
              <div className='w-full'>
                <label className='text-sm font-semibold '>Type</label>
                <select name="type" id="type" className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black focus:ring-0' onChange={e => setData('type', e.target.value)}>
                  <option value="" disabled selected>Select Type...</option>
                  <option value="home">Home</option>
                  <option value="office">Office</option>
                  <option value="other">Other</option>

                </select>
                {/* <input
                  type=''
                  className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black'
                  placeholder='Enter phone'
                  value={data.phone_number}
                  onChange={(e) => setData('phone_number', e.target.value)}
                /> */}
              </div>
            </div>

            <div>
              <button type='submit' className='flex items-center justify-between bg-black border border-black text-white px-4 py-2 rounded-sm w-full mb-3' onClick={e => handleSubmit(e)}>
                Update Details<BsArrowRight className='text-2xl' />
              </button>
              <button type='button' className='flex items-center justify-between border border-black px-4 py-2 rounded-sm w-full' onClick={toggleEditAddress}>
                Cancel<BsArrowRight className='text-2xl' />
              </button>
            </div>
          </form>
          <button onClick={toggleEditAddress} className='absolute -top-3 -right-3 text-3xl bg-white rounded-full'><SlClose /></button>
        </motion.div>
      </div>
    </>
  )
}

export default AddressModel;