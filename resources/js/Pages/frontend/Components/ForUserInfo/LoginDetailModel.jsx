import React, { useRef, useEffect } from 'react';
import { BsArrowRight } from "react-icons/bs";
import { SlClose } from "react-icons/sl";
import { motion } from "framer-motion";
import { router, useForm } from '@inertiajs/react';
import { handleError } from '@/Components/HandleToast';

const LoginDetailModel = ({ isOpen, toggleEditLogin, customer }) => {

  const { data, setData } = useForm({
    email: customer.email || "",
    password_old: '',
    password_new: '',
    // password_new_confirmation: '',
  })

  const modalRef = useRef(null);

  const handleClickOutside = (event) => {
    if (modalRef.current && !modalRef.current.contains(event.target)) {
      toggleEditLogin();
    }
  };

  const handleUpdateLoginDetails = (e) => {
    e.preventDefault();

    router.post(route('updateLoginDetails'), {
      email: data.email,
      password_old: data.password_old,
      password_new: data.password_new,
      _method:"PUT",
    }, {
      preserveScroll:true,
      onError: (error) => {
        handleError(error);
      },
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
          className='bg-white p-6 rounded-lg shadow-lg w-full max-w-screen-md relative' ref={modalRef}>
          <h2 className='text-2xl font-bold mb-6 uppercase'>Edit Login Details</h2>
          <form className=''>
            <div className='mb-5'>
              <label className='text-sm font-semibold'>Email</label>
              <input
                type='text'
                className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black'
                placeholder='Enter email'
                value={data.email}
                onChange={e => setData('email', e.target.value)}
              />
            </div>
            <div className='mb-5'>
              <label className='text-sm font-semibold'>Old Password</label>
              <input
                type='text'
                className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black'
                placeholder='Enter old password'
                value={data.password_old}
                onChange={e => setData('password_old', e.target.value)}
              />
            </div>
            <div className='mb-5'>
              <label className='text-sm font-semibold'>New Password</label>
              <input
                type='text'
                className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black'
                placeholder='Enter new password'
                value={data.password_new}
                onChange={e => setData('password_new', e.target.value)}
              />
            </div>
            {/* <div className='mb-10'>
              <label className='text-sm font-semibold'>Confirm New Password</label>
              <input 
              type='text' 
              className='border border-gray-300 p-2 w-full rounded-sm focus:outline-none hover:border-black' 
              placeholder='Enter new password' 
              value={data.password_new_confirmation}
              onChange={e => setData('password_new_confirmation', e.target.value)}
              />
            </div> */}

            <div>
              <button type='submit' className='flex items-center justify-between bg-black border border-black text-white px-4 py-2 rounded-sm w-full mb-3' onClick={e=>handleUpdateLoginDetails(e)}>
                Save Changes<BsArrowRight className='text-2xl' />
              </button>
              <button type='button' className='flex items-center justify-between border border-black px-4 py-2 rounded-sm w-full' onClick={toggleEditLogin}>
                Cancel<BsArrowRight className='text-2xl' />
              </button>
            </div>
          </form>
          <button onClick={toggleEditLogin} className='absolute -top-3 -right-3 text-3xl bg-white rounded-full'><SlClose /></button>
        </motion.div>
      </div>
    </>
  )
}

export default LoginDetailModel