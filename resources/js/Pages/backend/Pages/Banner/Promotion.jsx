import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { GoArrowUpRight } from 'react-icons/go';
import { useState } from 'react';
import ImageUploader from '@/Components/ImageUploader';
import { BsArrowRight } from 'react-icons/bs';
import { handleError } from '@/Components/HandleToast';

export default function Index({ promotions, can }) {

    const [selectedBanner, setSelectedBanner] = useState(null)

    const firstBanner = promotions[0]
    const secondBanner = promotions[1]

    const [isEditing, setIsEditing] = useState(false)

    const toggleEdit = (position = false) => {

        if (position !== null) {
            if (position === "first") {
                setSelectedBanner(promotions[0]);
            } else if (position === "second") {
                setSelectedBanner(promotions[1]);
            }
            setIsEditing(position)
        } else {
            setIsEditing(false)
        }
    }


    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <div className='card-body'>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href="#">CMS</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('admin.banners')} >Banner</Link></li>
                            <li className="breadcrumb-item active">Advertisement Banner</li>
                        </ol>
                        <h4 className="main-title mb-0">Advertisement Banner Management</h4>
                        <p className="text-secondary mt-3 w-70 msg-bubble">Manage all the Advertisement Banners of your CMS.
                            With Advertisement Banner Management user can create a new advertisement banner,
                            update the existing one & remove the unnecessary ones. </p>
                    </div>
                </div>
            </div>

            <div className="">
                <>
                    <div className="container md:flex gap-5 px-4 md:px-0">
                        <div className='flex-1 rounded-lg mb-5 md:mb-0 bg-cover bg-center'
                            style={{
                                backgroundImage: firstBanner?.image
                                    ? `url(/images/${firstBanner?.image})`
                                    : `url(/placeholder/750x480.jpg)`,
                            }}
                        >
                            <div className="uppercase text-white p-8 md:p-12 pt-44 md:pt-52 relative">
                                <button className='absolute top-4 right-4 border px-6 py-2 rounded-full' onClick={e => toggleEdit('first')}>
                                    Edit
                                </button>
                                <p className="text-xs font-medium">{firstBanner?.tag ?? "demo tag"}</p>
                                <h2 className="py-5 text-4xl font-bold italic w-2/3">
                                    {firstBanner?.title ?? 'this is demo title you can use'}
                                </h2>
                                <Link href={firstBanner?.link ?? '/shop'}>
                                    <button className="group uppercase text-sm font-medium flex items-center gap-2 border-b-2 pb-1 hover:border-orange-500 hover:text-orange-500 duration-200">
                                        shop now
                                        <GoArrowUpRight className="text-xl group-hover:rotate-45 duration-300" />
                                    </button>
                                </Link>
                            </div>
                        </div>

                        <div className='flex-1 rounded-lg bg-center md:bg-auto bg-cover bg-center'
                            style={{
                                backgroundImage: secondBanner?.image
                                    ? `url(/images/${secondBanner?.image})`
                                    : `url(/placeholder/750x480.jpg)`,
                            }}
                        >
                            <div className="uppercase text-white p-8 md:p-12 pt-44 md:pt-52 relative">
                                <button className='absolute top-4 right-4 border px-6 py-2 rounded-full' onClick={e => toggleEdit('second')}>
                                    Edit
                                </button>
                                <p className="text-xs font-medium">{secondBanner?.tag ?? "demo tag"}</p>
                                <h2 className="py-5 text-4xl font-bold italic w-2/3">
                                    {secondBanner?.title ?? 'this is demo title you can use'}
                                </h2>
                                <Link href={secondBanner?.link ?? '/shop'}>
                                    <button className="group uppercase text-sm font-medium flex items-center gap-2 border-b-2 pb-1 hover:border-orange-500 hover:text-orange-500 duration-200">
                                        shop now
                                        <GoArrowUpRight className="text-xl group-hover:rotate-45 duration-300" />
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </>

            </div>

            <Modal isOpen={isEditing} toggleEdit={toggleEdit} banner={selectedBanner} />
        </AuthenticatedLayout>
    );
}


const Modal = ({ isOpen, toggleEdit, banner }) => {


    const { data, setData, reset } = useForm({
        image: null,
        tag: banner?.tag || "",
        title: banner?.title || "",
        link: banner?.link || "",
    });

    const handleBannerImageSelect = (file) => {
        setData('image', file);
    };

    const handleToggleEdit = (e) => {
        e.preventDefault();
        reset('link', 'tag', 'title')
        toggleEdit();
    }


    const handleSubmit = (e) => {

        e.preventDefault();

        const formData = new FormData;

        formData.append('tag', data.tag)
        formData.append('title', data.title)
        formData.append('subtitle', data.subtitle)
        formData.append('link', data.link)
        formData.append('position', isOpen)

        if (data.image) {
            formData.append('image', data.image);
        }
        router.post(route('promotion_banners.store'), formData, {
            onSuccess: () => {
                window.location.reload(); // Reload the page after successful submission
            },
            onError: (error) => {
                handleError(error)
            }
        })

    }


    return (
        <>
            <div className={`modal fade ${isOpen !== false ? "show" : ""}`} tabIndex="-1" style={{ display: isOpen !== false ? "block" : "none" }}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        {/* Modal Header */}
                        <div className="modal-header">
                            <h5 className="text-xl">Edit Promotion Banner</h5>
                            <button type="button" className="btn-close" onClick={e => handleToggleEdit(e)}></button>
                        </div>

                        {/* Modal Body */}
                        <div className="modal-body">
                            <form>
                                {/* Image Section */}
                                <div className='mb-3'>
                                    <ImageUploader onImageSelect={handleBannerImageSelect} initialImage={banner?.image} />
                                    {/* {errors['banner_image'] && <div className="invalid-feedback">{errors['banner_image']}</div>} */}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Tag</label>
                                    <input type="text" className="form-control" value={data?.tag} placeholder="Enter Tag" onChange={(e) => setData('tag', e.target.value)} />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Title</label>
                                    <input type="text" className="form-control" value={data?.title} placeholder="Enter Title" onChange={(e) => setData('title', e.target.value)} />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Link</label>
                                    <input type="text" className="form-control" value={data?.link} placeholder="Enter Link" onChange={(e) => setData('link', e.target.value)} />
                                </div>


                                {/* Action Buttons */}
                                <div className="d-flex justify-content-between">
                                    <button onClick={e => handleSubmit(e)} className="btn btn-primary w-100 me-2 d-flex align-items-center justify-content-center">
                                        Update Details <BsArrowRight className="ms-2" />
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-outline-dark w-100 d-flex align-items-center justify-content-center"
                                        onClick={handleToggleEdit}
                                    >
                                        Cancel <BsArrowRight className="ms-2" />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            {isOpen && <div className="modal-backdrop fade show"></div>}
        </>
    );
};



