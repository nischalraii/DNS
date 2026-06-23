import React from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/frontend/GuestLayout';
import { handleError } from '@/Components/HandleToast';

const Register = () => {
  const { data, setData, post, processing, errors } = useForm({
    full_name: '',
    email: '',
    phone_number: '',
    password: '',
    password_confirmation: '',
  });

  const handleChange = (e) => {
    setData(e.target.name, e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    router.post(route('register.store'),data,{
      onError:(error)=>{
        handleError(error);
      }
    }); // Send data to the `/register` endpoint
  };

  return (
    <GuestLayout>
      <div className="container pt-14 md:w-[50%] lg:w-[30%] px-4 md:px-0">
        <h1 className="text-center font-medium text-2xl mb-8">Register</h1>
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label htmlFor="full_name" className="uppercase text-sm">
              Full Name*
            </label>
            <br />
            <input
              type="text"
              name="full_name"
              value={data.full_name}
              onChange={handleChange}
              className="p-2 border rounded border-gray-300 w-full"
            />
            {errors.full_name && <p className="text-red-500 text-sm">{errors.full_name}</p>}
          </div>

          <div className="mb-5">
            <label htmlFor="email" className="uppercase text-sm">
              Email*
            </label>
            <br />
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              className="p-2 border rounded border-gray-300 w-full"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
          </div>

          <div className="mb-5">
            <label htmlFor="phone_number" className="uppercase text-sm">
              Phone*
            </label>
            <br />
            <input
              type="text"
              name="phone_number"
              value={data.phone_number}
              onChange={handleChange}
              className="p-2 border rounded border-gray-300 w-full"
            />
            {errors.phone_number && <p className="text-red-500 text-sm">{errors.phone_number}</p>}
          </div>

          <div className="mb-5">
            <label htmlFor="password" className="uppercase text-sm">
              Password*
            </label>
            <br />
            <input
              type="password"
              name="password"
              value={data.password}
              onChange={handleChange}
              className="p-2 border rounded border-gray-300 w-full"
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password}</p>}
          </div>

          <div className="mb-5">
            <label htmlFor="password_confirmation" className="uppercase text-sm">
              Confirm Password*
            </label>
            <br />
            <input
              type="password"
              name="password_confirmation"
              value={data.password_confirmation}
              onChange={handleChange}
              className="p-2 border rounded border-gray-300 w-full"
            />
            {errors.password_confirmation && (
              <p className="text-red-500 text-sm">{errors.password_confirmation}</p>
            )}
          </div>

          <button
            type="submit"
            className="uppercase text-sm p-2 border border-black bg-black text-white w-full rounded hover:bg-white hover:text-black duration-300"
            disabled={processing}
          >
            Register
          </button>
        </form>
        <p className="text-sm mt-5 font-light">
          Already have an account?{' '}
          <Link href="/login">
            <button className="underline">Log in instead!</button>
          </Link>
        </p>
      </div>
    </GuestLayout>
  );
};

export default Register;
