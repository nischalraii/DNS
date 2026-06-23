import React, { useRef, useEffect, useState } from 'react';
import { BsArrowRight } from "react-icons/bs";
import { SlClose } from "react-icons/sl";
import { motion } from "framer-motion";
import { router, useForm } from '@inertiajs/react';
import { handleError } from '@/Components/HandleToast';
import ProfileImage from '../../resuable/ProfileImage';

const UserDetailModel = ({ isOpen, toggleEditUserDetail, customer }) => {

  const [frontImage,setFrontImage] = useState([]);
  const [image, setImage] = useState([]);
  const [removed,setRemoved] = useState(false);

  const toggleRemoved=()=>{
    setRemoved(!removed);
  }

  const { data, setData } = useForm({
    full_name: customer.full_name || "",
    phone_number: customer.phone_number || "",
  })
  const modalRef = useRef(null);

  const handleClickOutside = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      toggleEditUserDetail();
    }
  };

  

  const handleUpdateDetails = (e) => {
    e.preventDefault();
    router.post(route('updateDetails'), {
      full_name: data.full_name,
      phone_number: data.phone_number,
      image:image,
      _method: 'PUT',
      removed:removed,
    }, {
      onSuccess: () => {
        toggleEditUserDetail();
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

  useEffect(() => {
    if (customer.image) {
      setFrontImage([`/images/${customer.image}`]);
    }else{
      setFrontImage([]);
    }
  }, [customer.image]);

  if (!isOpen) return null;

  return (
    <>
      <div className='fixed inset-0 flex items-center justify-center z-20 bg-black bg-opacity-50 px-4 md:px-0'>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className='bg-white p-7 rounded-lg shadow-lg w-full max-w-screen-md relative' ref={modalRef}>
          <h2 className='text-2xl font-bold mb-6'>Edit Your Details</h2>
          <form className=''>
            <div className='flex items-center gap-8'>
              <div className="w-[15%]">
                <ProfileImage image={frontImage} setFrontImage={setFrontImage} setImage={setImage} imageNum={1} toggleRemoved={toggleRemoved}/>
              </div>
              <div className='mb-5 w-[85%]'>
                <label className='text-sm font-semibold'>Full Name</label>
                <input
                  type='text'
                  className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black'
                  placeholder='Enter full name'
                  value={data.full_name}
                  onChange={e => setData('full_name', e.target.value)}
                />
              </div>
            </div>
            <div className='mb-5'>
              <label className='text-sm font-semibold'>Phone Number</label>
              <input
                type='text'
                className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black'
                placeholder='Enter phone number'
                value={data.phone_number}
                onChange={e => setData('phone_number', e.target.value)}
              />
            </div>
            <div>
              <button type='submit' className='flex items-center justify-between bg-black border border-black text-white px-4 py-2 rounded-sm w-full mb-3' onClick={e => handleUpdateDetails(e)}>
                Update Details<BsArrowRight className='text-2xl' />
              </button>
              <button type='button' className='flex items-center justify-between border border-black px-4 py-2 rounded-sm w-full' onClick={toggleEditUserDetail}>
                Cancel<BsArrowRight className='text-2xl' />
              </button>
            </div>
          </form>
          <button onClick={toggleEditUserDetail} className='absolute -top-3 -right-3 text-3xl bg-white rounded-full'><SlClose /></button>
        </motion.div>
      </div >
    </>
  )
}

export default UserDetailModel;