import React, { useState } from 'react'
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Link, router } from '@inertiajs/react';
import FirstAboutModal from './Partials/FirstAboutModal';
import SecondAboutModal from './Partials/SecondAboutModal';
import ImageSelector from '@/Components/ImageSelector';
import { handleError } from '@/Components/HandleToast';

const About = ({ dbFirst, dbSecond, dbThird }) => {

    const first = JSON.parse(dbFirst);
    const second = JSON.parse(dbSecond);
    const [third, setThird] = useState(JSON.parse(dbThird) || null);
    const [isFirstOpen, setIsFirstOpen] = useState(false);
    const [isSecondOpen, setIsSecondOpen] = useState(false);
    const [isThirdOpen, setIsThirdOpen] = useState(false);

    const handleFirstToggle = () => {
        setIsFirstOpen(!isFirstOpen);
    }
    const handleSecondToggle = () => {
        setIsSecondOpen(!isSecondOpen); 
    }
    const handleThirdToggle = () => {
        setIsThirdOpen(!isThirdOpen);
    }

    const handleFirstImageChange = (image) => {
        setThird((prev) => {
            return {
                ...prev,
                children: prev.children.map((child, i) =>
                    i === 0 ? { ...child, icon: image } : child
                ),
            };
        });
    };
    const handleSecondImageChange = (image) => {
        setThird((prev) => {
            return {
                ...prev,
                children: prev.children.map((child, i) =>
                    i === 1 ? { ...child, icon: image } : child
                ),
            };
        });
    };
    const handleThirdImageChange = (image) => {
        setThird((prev) => {
            return {
                ...prev,
                children: prev.children.map((child, i) =>
                    i === 2 ? { ...child, icon: image } : child
                ),
            };
        });
    };

    const handleThirdSubmit = () => {

        const formData = new FormData;

        formData.append('_method', "PUT")
        formData.append('title', third.title)
        formData.append('description', third.description)
        third.children.map((child, index) => {
            formData.append(`children[${index}][title]`, child.title)
            formData.append(`children[${index}][description]`, child.description)
            if (child.icon) {
                formData.append(`children[${index}][icon]`, child.icon)
            }
        })

        router.post(route('about-us.update', "third"), formData, {
            preserveScroll: true,
            onSuccess: () => {
                handleThirdToggle();
            },
            onError: (error) => {
                handleError(error);
            }
        })
    }


    return (
        <>
            <AuthenticatedLayout>

                <div className="d-md-flex align-items-center justify-content-between mb-8">
                    <div>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href="#">Configuration</Link></li>
                            <li className="breadcrumb-item active"><Link href="">System Settings</Link></li>
                            <li className="breadcrumb-item active">Contact Info</li>
                        </ol>
                        <h4 className="main-title mb-0">Contact Info Management</h4>
                        <p className="text-secondary mt-3 w-4/5 msg-bubble">Manage contact information for your website. Manage contact information for your website. Manage contact information for your website.</p>
                    </div>
                </div>

                <div>
                    <FirstAboutModal isOpen={isFirstOpen} toggleEdit={handleFirstToggle} selectedSection={first} />

                    <div className='container flex md:flex-row flex-col-reverse items-center pb-20 gap-12 md:gap-24'>
                        <div className='flex-1 flex justify-center'>
                            <img src={first?.image ? `/images/${first?.image}` : '/placeholder/no-image.png'} alt="" className='' />
                        </div>

                        <div className='flex-1 px-4 md:px-0'>
                            <h2 className='font-semibold text-4xl md:text-5xl pb-8 md:leading-[4rem]'>{first?.title ?? "First Title Goes Here "}</h2>
                            <p className='text-lg'>{first?.description ?? "First description goes here."}</p>
                            <button className='text-blue-500 border my-4 px-5 border-blue-500 py-2 font-semibold hover:bg-blue-500 hover:text-white rounded-full border-double' onClick={handleFirstToggle}>
                                Edit
                            </button>
                        </div>
                    </div>
                </div>

                <div>
                    <SecondAboutModal isOpen={isSecondOpen} toggleEdit={handleSecondToggle} selectedSection={second} />
                    <div className='container flex md:flex-row flex-col-reverse items-center pb-20 gap-12 md:gap-24'>

                        <div className='flex-1 text-right px-4 md:px-0'>
                            <h2 className='font-semibold text-4xl md:text-5xl pb-8 md:leading-[4rem]'>{second?.title ?? "Second Title Goes Here "}</h2>
                            <p className='text-lg'>{second?.description ?? "Second description goes here."}</p>
                            <button className='text-blue-500 border my-4 px-5 border-blue-500 py-2 font-semibold hover:bg-blue-500 hover:text-white rounded-full border-double' onClick={handleSecondToggle}>
                                Edit
                            </button>
                        </div>
                        <div className='flex-1 flex justify-center'>
                            <img src={second?.image ? `/images/${second?.image}` : '/placeholder/no-image.png'} alt="" className='' />
                        </div>
                    </div>
                </div>

                <div className='container my-16 text-center border border-gray-300 rounded-md p-6 py-20 shadow-md'>
                    {isThirdOpen ? (
                        <>
                            <div className=" flex justify-center gap-3 pb-4">
                                <button className='text-blue-500 border  px-5 border-blue-500 py-2 font-semibold hover:bg-blue-500 hover:text-white rounded-full border-double' onClick={handleThirdSubmit}>
                                    Save
                                </button>
                                <button className='text-red-500 border  px-5 border-red-500 py-2 font-semibold hover:bg-red-500 hover:text-white rounded-full border-double' onClick={handleThirdToggle}>
                                    Cancel
                                </button>
                            </div>

                            <input
                                value={third?.title || ''}
                                className="text-4xl font-medium mb-4 py-1 focus:ring-0 text-center rounded-full"
                                onChange={e => setThird(prev => ({
                                    ...prev,
                                    title: e.target.value, // Update the `title` property of `third`
                                }))}
                            />
                            <div>
                                <input
                                    className='md:w-[50%] mx-auto mb-16 focus:ring-0 py-1 text-center rounded-full'
                                    value={third?.description}
                                    onChange={e => setThird(prev => ({
                                        ...prev,
                                        description: e.target.value, // Update the `title` property of `third`
                                    }))}
                                />
                            </div>

                            <div className='flex md:flex-row flex-col gap-12 md:gap-5'>
                                <div className='flex-1'>
                                    <ImageSelector dbImage={third?.children[0]?.icon} handleImageChange={handleFirstImageChange} />
                                    <input className='text-2xl font-medium mb-4 py-1 text-center  focus:ring-0 rounded-full' value={third?.children[0]?.title}
                                        onChange={e => setThird((prev) => ({
                                            ...prev,
                                            children: prev.children.map((child, index) => index === 0 ? {
                                                ...child
                                                , title: e.target.value
                                            } : child)
                                        }))}
                                    />
                                    <p><textarea
                                        value={third?.children[0]?.description}
                                        className='w-full rounded-md'
                                        onChange={e => setThird((prev) => ({
                                            ...prev,
                                            children: prev.children.map((child, index) => index === 0 ? {
                                                ...child
                                                , description: e.target.value
                                            } : child)
                                        }))}
                                    /></p>
                                </div>
                                <div className='flex-1'>
                                    <ImageSelector dbImage={third?.children[1]?.icon} handleImageChange={handleSecondImageChange} />
                                    <input className='text-2xl font-medium mb-4 py-1 text-center  focus:ring-0 rounded-full' value={third?.children[1]?.title}
                                        onChange={e => setThird((prev) => ({
                                            ...prev,
                                            children: prev.children.map((child, index) => index === 1 ? {
                                                ...child
                                                , title: e.target.value
                                            } : child)
                                        }))}
                                    />
                                    <p><textarea
                                        value={third?.children[1]?.description}
                                        className='w-full rounded-md'
                                        onChange={e => setThird((prev) => ({
                                            ...prev,
                                            children: prev.children.map((child, index) => index === 1 ? {
                                                ...child
                                                , description: e.target.value
                                            } : child)
                                        }))}
                                    /></p>
                                </div>
                                <div className='flex-1'>
                                    <ImageSelector dbImage={third?.children[2]?.icon} handleImageChange={handleThirdImageChange} />
                                    <input className='text-2xl font-medium mb-4 py-1 text-center  focus:ring-0 rounded-full' value={third?.children[2]?.title}
                                        onChange={e => setThird((prev) => ({
                                            ...prev,
                                            children: prev.children.map((child, index) => index === 2 ? {
                                                ...child
                                                , title: e.target.value
                                            } : child)
                                        }))}
                                    />
                                    <p><textarea
                                        value={third?.children[2]?.description}
                                        className='w-full rounded-md'
                                        onChange={e => setThird((prev) => ({
                                            ...prev,
                                            children: prev.children.map((child, index) => index === 2 ? {
                                                ...child
                                                , description: e.target.value
                                            } : child)
                                        }))}
                                    /></p>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="text-center  pb-4">
                                <button className='text-blue-500 border  px-5 border-blue-500 py-2 font-semibold hover:bg-blue-500 hover:text-white rounded-full border-double' onClick={handleThirdToggle}>
                                    Edit
                                </button>
                            </div>

                            <h2 className='text-4xl font-medium pb-4'>{third?.title??"Third Title"}</h2>
                            <p className='md:w-[50%] mx-auto mb-16'>{third?.description??"Third Description goes here"}</p>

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
                        </>
                    )
                    }


                </div >
            </AuthenticatedLayout >
        </>
    )
}

export default About