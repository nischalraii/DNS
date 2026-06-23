import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Head, Link, router, useForm } from '@inertiajs/react';
import { GoArrowUpRight } from 'react-icons/go';
import { useState } from 'react';
import ImageUploader from '@/Components/ImageUploader';
import { BsArrowRight } from 'react-icons/bs';

export default function Index({ advertisementBanner, can }) {

    const [isEditing, setIsEditing] = useState(false)

    const toggleEdit = () => {
        setIsEditing(!isEditing)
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
            {/* {can.create_advertisement_banner && (

            <div className='mb-5 w-full d-flex'>
                <Link href="/admin/advertisement_banners/create" className="btn btn-primary d-flex align-items-center gap-2">
                    <i className='ri-add-circle-line fs-18 lh-1'></i>Create Advertisement Banner
                </Link>
            </div>
            )} */}
            <div className="">
                <>
                    <div className='md:bg-center bg-fixed bg-left-top relative bg-cover'
                        style={{
                            backgroundImage: advertisementBanner?.image
                                ? `url(/images/${advertisementBanner?.image})`
                                : `url(/placeholder/1920x820.jpg)`,
                        }}
                    >

                        <button className='absolute right-4 top-4 rounded-full text-white border px-6 py-2' onClick={toggleEdit}>
                            Edit
                        </button>
                        <div className="bg-black bg-opacity-50 text-center uppercase text-white py-16 md:py-32 bg-fixed">
                            <p className="text-xs font-semibold">{advertisementBanner?.tag ?? "tag goes here"}</p>
                            <h2 className="text-4xl md:text-6xl font-bold py-5">
                                {advertisementBanner?.title ?? 'Title goes here'}
                            </h2>
                            <p className="pb-12">{advertisementBanner?.subtitle ?? 'here goes a medium lenght subtitle'}</p>
                            <Link href={advertisementBanner?.link ?? "/shop"}>
                                <button className="group uppercase p-3 px-7 border border-white flex items-center gap-2 mx-auto font-medium text-sm rounded-md">shop now <GoArrowUpRight className="text-xl group-hover:rotate-45 duration-300" /></button>
                            </Link>
                        </div>
                    </div>
                </>

                {/* <div className='mb-3'>
                    <h5 className="fs-5 text-black mb-2">Advertisement Banner List</h5>
                    <span className=''>Manage all your advertisement banner data from the list below.</span>
                </div>                    <div>
                    <AdvertisementBannerTable advertisementBanners={advertisementBanners} can={can}/>
                </div> */}
            </div>

            <Modal isOpen={isEditing} toggleEdit={toggleEdit} advertisementBanner={advertisementBanner} />

        </AuthenticatedLayout>
    );
}


const Modal = ({ isOpen, toggleEdit, advertisementBanner }) => {

    const { data, setData } = useForm({
        image: null,
        tag: advertisementBanner?.tag||"",
        title: advertisementBanner?.title || "",
        subtitle: advertisementBanner?.subtitle || "",
        link: advertisementBanner?.link || "",
    });

    const handleBannerImageSelect = (file) => {
        setData('image', file);
    };

    const handleSubmit = (e) => {
        
        e.preventDefault();

        const formData = new FormData;

        formData.append('tag', data.tag)
        formData.append('title', data.title)
        formData.append('subtitle', data.subtitle)
        formData.append('link', data.link)
            
        if (data.image) {
            formData.append('image', data.image);
        }
        router.post(route('advertisement_banners.store'), formData, {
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
            <div className={`modal fade ${isOpen ? "show" : ""}`} tabIndex="-1" style={{ display: isOpen ? "block" : "none" }}>
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        {/* Modal Header */}
                        <div className="modal-header">
                            <h5 className="text-xl">Edit Advertisement Banner</h5>
                            <button type="button" className="btn-close" onClick={toggleEdit}></button>
                        </div>

                        {/* Modal Body */}
                        <div className="modal-body">
                            <form>
                                {/* Image Section */}
                                <div className='mb-3'>
                                    <ImageUploader onImageSelect={handleBannerImageSelect} initialImage={advertisementBanner?.image} />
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
                                    <label className="form-label">Subtitle</label>
                                    <input type="text" className="form-control" value={data?.subtitle} placeholder="Enter Subtitle" onChange={(e) => setData('subtitle', e.target.value)} />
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
                                        onClick={toggleEdit}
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

