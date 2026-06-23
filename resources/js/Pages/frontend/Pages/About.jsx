import React from 'react'
import AboutBanner from '../Components/ForAbout/AboutBanner'
import GuestLayout from '@/Layouts/frontend/GuestLayout';

const About = ({ dbFirst, dbSecond, dbThird }) => {
     const first = JSON.parse(dbFirst);
     const second = JSON.parse(dbSecond);
     const third = JSON.parse(dbThird);
     return (
          <>
               <GuestLayout>
                    <AboutBanner />
                    <div className='container flex md:flex-row flex-col-reverse items-center py-20 gap-12 md:gap-24'>
                         <div className='flex-1'>
                              <div className='flex justify-center'>
                                   <img src={first?.image ? `/images/${first?.image}` : '/placeholder/no-image.png'} alt="" className='' />
                              </div>
                         </div>

                         <div className='flex-1 px-4 md:px-0'>
                              <h2 className='font-semibold text-4xl md:text-5xl pb-8 md:leading-[4rem]'>{first?.title ?? "First Title Goes Here "}</h2>
                              <p className='text-lg'>{first?.description ?? "First description goes here."}</p>
                         </div>
                    </div>

                    <div className='container md:flex items-center gap-24'>
                         <div className='flex-1 space-y-8 px-4 md:px-0 mb-12 md:mb-0'>
                              <div className='text-right'>
                                   <h2 className='font-semibold text-4xl md:text-5xl pb-8 md:leading-[4rem]'>{second?.title ?? "Second Title Goes Here "}</h2>
                                   <p className='text-lg'>{second?.description ?? "Second description goes here."}</p>
                              </div>
                         </div>

                         <div className='flex-1'>
                              <div className='flex justify-center'>
                                   <img src={second?.image ? `/images/${second?.image}` : '/placeholder/no-image.png'} alt="" className='' />
                              </div>
                         </div>
                    </div>

                    <div className='container my-16 text-center border border-gray-300 rounded-md p-6 py-20 shadow-md'>
                         <h2 className='text-4xl font-medium pb-4'>{third?.title ?? "Third Title"}</h2>
                         <p className='md:w-[50%] mx-auto mb-16'>{third?.description ?? "Third Description goes here"}</p>

                         <div className='flex md:flex-row flex-col gap-12 md:gap-5'>
                              <div className='flex-1'>
                                   <img src={third?.children[0]?.icon ? `/frontend/images/about/${third?.children[0]?.icon}` : '/placeholder/no-image.png'} alt="" className='size-16 mb-4 mx-auto' />
                                   <h3 className='text-2xl font-medium pb-4'>{third?.children[0]?.title}</h3>
                                   <p>{third?.children[0]?.description}</p>
                              </div>
                              <div className='flex-1'>
                                   <img src={third?.children[1]?.icon ? `/frontend/images/about/${third?.children[1]?.icon}` : '/placeholder/no-image.png'} alt="" className='size-16 mb-4 mx-auto' />
                                   <h3 className='text-2xl font-medium pb-4'>{third?.children[1]?.title}</h3>
                                   <p>{third?.children[1]?.description}</p>
                              </div>
                              <div className='flex-1'>
                                   <img src={third?.children[2]?.icon ? `/frontend/images/about/${third?.children[2]?.icon}` : '/placeholder/no-image.png'} alt="" className='size-16 mb-4 mx-auto' />
                                   <h3 className='text-2xl font-medium pb-4'>{third?.children[2]?.title}</h3>
                                   <p>{third?.children[2]?.description}</p>
                              </div>
                         </div>
                    </div>
               </GuestLayout>
          </>
     )
}

export default About