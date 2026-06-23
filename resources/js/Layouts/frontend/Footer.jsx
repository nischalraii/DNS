import React, { useState } from 'react'
import { TiSocialFacebook, TiSocialTwitter } from "react-icons/ti";
import { GoArrowUpRight } from "react-icons/go";
import { FaInstagram } from "react-icons/fa";
import { Link, router, usePage } from '@inertiajs/react';
import { handleError } from '@/Components/HandleToast';

const Footer = ({ }) => {
     const main_contact = usePage().props.main_contact;
     const footer = usePage().props.footer;

     const [email, setEmail] = useState('');

     const handleSubscribe = () => {
          
          router.post(route('newsletters.subscribe'), { email: email.toLowerCase() }, {
               preserveScroll: true,
               onSuccess:()=>{
                    setEmail('');
               },
               onError: (error) => {
                    handleError(error);
               }
          })
     }


     return (
          <div className='bg-black text-white  mt-16 px-4 md:px-0'>
               <div className='container md:flex  justify-between py-16'>
                    <div className='mb-16 md:mb-0'>
                         <h2 className='font-bold text-3xl pb-5'>D&S</h2>
                         <ul className='leading-8 pb-5'>
                              <li>Address: {main_contact?.address}</li>
                              <li>Email: <span className='font-medium'>{main_contact?.email}</span></li>
                              <li>Phone: <span className='font-medium'>{main_contact?.phone_number}</span></li>
                         </ul>
                         <a href="https://maps.app.goo.gl/7GfeP2xfnVSjELNQ7" target='blank'>
                              <button className='flex items-center gap-2 border-b pb-1 hover:text-orange-500 hover:border-orange-500 duration-300'>Get direction<GoArrowUpRight /></button>
                         </a>

                         <ul className='flex gap-3 mt-6'>
                              <li>
                                   <Link href={footer?.social_links?.facebook}>
                                        <TiSocialFacebook className='text-4xl rounded-full border border-white p-1' />
                                   </Link>
                              </li>
                              <li>
                                   <Link href={footer?.social_links?.instagram}>
                                        <FaInstagram className='text-4xl rounded-full border border-white p-2' />
                                   </Link>
                              </li>
                              <li>
                                   <Link href={footer?.social_links?.twitter}>
                                        <TiSocialTwitter className='text-4xl rounded-full border border-white p-1' />
                                   </Link>
                              </li>
                         </ul>
                    </div>

                    <div className='mb-16 md:mb-0'>
                         <h3 className='text-xl font-medium pb-5'>{footer?.first?.title}</h3>
                         <ul className='leading-8'>
                              {footer?.first?.children.length > 0 && footer?.first?.children.map((child, index) => {
                                   return (
                                        <Link href={child.link} key={index}><li>{child.title}</li></Link>
                                   )
                              })}
                         </ul>
                    </div>

                    <div className='mb-16 md:mb-0'>
                         <h3 className='text-xl font-medium pb-5'>{footer?.second?.title}</h3>
                         <ul className='leading-8'>
                              {footer?.second?.children.length > 0 && footer?.second?.children.map((child, index) => {
                                   return (
                                        <Link href={child.link} key={index}><li>{child.title}</li></Link>
                                   )
                              })}
                         </ul>
                    </div>

                    <div className='md:w-[31%]'>
                         <h3 className='text-xl font-medium'>Sign Up for Email</h3>
                         <p className='py-4'>Sign up to get first dibs on new arrivals, sales, exclusive content, events and more!</p>
                         <div className='border border-white rounded-lg flex justify-between p-1'>
                              <input type="email" className='p-2 w-full bg-transparent focus:outline-none focus:ring-0 focus:border-0 border-0' value={email} onChange={e => setEmail(e.target.value)} placeholder='Enter your email...' />
                              <button disabled={email===''} className={`px-4 border border-white rounded ${email==='' ? ' text-white bg-transparent':'bg-white text-black '}`} onClick={handleSubscribe}>Subscribe</button>
                         </div>
                    </div>

               </div>

               <div className='container md:flex border-t py-5 justify-between text-center'>
                    <p className='mb-2 md:mb-0'>© 2024 D&S Store. All Rights Reserved</p>
                    <p>Design and develop by SysQube Technology</p>
               </div>
          </div>
     )
}

export default Footer