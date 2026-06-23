
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { handleError } from '@/Components/HandleToast';
import { GoArrowUpRight } from 'react-icons/go';
import { FaInstagram, FaRegEdit } from 'react-icons/fa';
import { TiSocialFacebook, TiSocialTwitter } from 'react-icons/ti';
import EditSocialLinksModal from './Partials/EditSocialLinksModal';
import EditFirstModal from './Partials/EditFirstModal';
import EditSecondModal from './Partials/EditSecondModal';


export default function Index({ social_links, first, second }) {

    console.log(second);

    const main_contact = usePage().props.main_contact;

    const [isEditSocialLinks, setIsEditSocialLinks] = useState(false)
    const [isEditFirst, setIsEditFirst] = useState(false)
    const [isEditSecond, setIsEditSecond] = useState(false)

    const toggleEditSocialLinks = () => {
        setIsEditSocialLinks(!isEditSocialLinks)
    }
    const toggleEditFirst = () => {
        setIsEditFirst(!isEditFirst)
    }
    const toggleEditSecond = () => {
        setIsEditSecond(!isEditSecond)
    }


    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href="#">Pages</Link></li>
                        <li className="breadcrumb-item active"><Link href={route('footers.index')}>Footer</Link></li>
                    </ol>
                    <h4 className="main-title mb-0">Footer Management</h4>
                    <p className="text-secondary mt-3 w-4/5 msg-bubble">Manage contact information for your website. Manage contact information for your website. Manage contact information for your website.</p>
                </div>
            </div>

            {/* <button className={`mb-5 flex btn ${isEditing ? 'btn-danger' : 'btn-primary'}`} onClick={() => setIsEditing(!isEditing)}>
                {isEditing ? <><i className='ri-close-line me-2' />Cancel Editing</> : <><i className='ri-edit-line me-2' />Edit Contact Information</>}
            </button> */}

            <div className='bg-black text-white  mt-16 px-8 '>
                <div className='container md:flex  justify-between py-16'>
                    <div className='mb-16 md:mb-0'>
                        <h2 className='font-bold text-3xl pb-5'>D&S</h2>
                        <ul className='leading-8 pb-5'>
                            <li>Address: {main_contact?.address}</li>
                            <li>Email: <span className='font-medium'>{main_contact?.email}</span></li>
                            <li>Phone: <span className='font-medium'>{main_contact?.phone_number}</span></li>
                        </ul>
                        {/* <a href="https://maps.app.goo.gl/7GfeP2xfnVSjELNQ7" target='blank'> */}
                        <button className='flex items-center gap-2 border-b pb-1 hover:text-orange-500 hover:border-orange-500 duration-300'>Get direction<GoArrowUpRight /></button>
                        {/* </a> */}

                        <div className='flex items-center gap-5 '>
                            
                            <ul className='flex gap-5 mt-8 items-center'>
                                <li><TiSocialFacebook className='text-4xl rounded-full border border-white p-1' /></li>
                                <li><FaInstagram className='text-4xl rounded-full border border-white p-2' /></li>
                                <li><TiSocialTwitter className='text-4xl rounded-full border border-white p-1' /></li>
                                <button className=' text-sm border-b ' onClick={toggleEditSocialLinks}>Edit</button>

                            </ul>
                        </div>
                    </div>

                    <div className='mb-16 md:mb-0 '>
                        <h3 className='text-xl font-medium pb-5'>
                            <div className='flex items-center gap-3'>
                            {first.title}
                            <button className=' text-smb ' onClick={toggleEditFirst}><FaRegEdit /></button>
                            </div>
                            {/* <span className='text-end '>
                                <button className='ms-8 text-sm border-b ' onClick={toggleEditFirst}>Edit</button>
                            </span> */}
                        </h3>
                        <ul className='leading-8'>
                            {first?.children.length > 0 && first.children.map((child, index) => {
                                return (
                                    <Link href={child.link} key={index}><li>{child.title}</li></Link>
                                )
                            })}
                        </ul>

                    </div>

                    <div className='mb-16 md:mb-0'>
                        <h3 className='text-xl font-medium pb-5'>
                        <div className='flex items-center gap-3'>
                            {second.title}
                            <button className=' text-smb ' onClick={toggleEditSecond}><FaRegEdit /></button>
                            </div>
                        </h3>
                        <ul className='leading-8'>
                            {second?.children.length > 0 && second.children.map((child, index) => {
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
                            <input type="email" className='p-2 w-full bg-transparent focus:outline-none focus:ring-0 focus:border-0 border-0' placeholder='Enter your email...' />
                            <button className='bg-white text-black px-4 rounded'>Subscribe</button>
                        </div>
                    </div>

                </div>

                {/* <div className='container md:flex border-t py-5 justify-between text-center'>
                    <p className='mb-2 md:mb-0'>© 2024 D&S Store. All Rights Reserved</p>
                    <p>Design and develop by SysQube Technology</p>
                </div> */}
            </div>

            <EditSocialLinksModal isOpen={isEditSocialLinks} toggleEdit={toggleEditSocialLinks} social_links={social_links} />
            <EditFirstModal isOpen={isEditFirst} toggleEdit={toggleEditFirst} first={first} />
            <EditSecondModal isOpen={isEditSecond} toggleEdit={toggleEditSecond} second={second} />

        </AuthenticatedLayout >
    );
}
