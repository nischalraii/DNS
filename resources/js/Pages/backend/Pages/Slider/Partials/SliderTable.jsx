import React from 'react';
import { Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { useState } from 'react';
import { handleError } from '@/Components/HandleToast';

const SliderTable = ({ sliders, can }) => {

    const [isOpen, setIsOpen] = useState(false);
    const [selectedSlider, setSelectedSlider] = useState(null);

    const handleView = (e, slider_id) => {
        e.preventDefault();
        const found = sliders.find((slider) => slider.id === slider_id);
        setSelectedSlider(found);
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
        setSelectedSlider(null);
    };

    return (
        <>
            <div className="table-responsive">
                <table className="table table-bordered table-responsive table-custom-bg">
                    <thead>
                        <tr>
                            <th scope="col" style={{ width: '5%' }} className='bg-table-head'>SN</th>
                            <th scope="col" className='bg-table-head'>Image</th>
                            <th scope="col" className='bg-table-head'>Title</th>
                            <th scope="col" className='bg-table-head w-[30%]'>Description</th>
                            {/* <th scope="col" className='bg-table-head'>Link</th> */}
                            <th scope="col" className='bg-table-head'>Status</th>
                            <th scope="col" className='bg-table-head w-[20%]'>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sliders && sliders.length > 0 ? (
                            <>
       

                                {sliders.map((slider, index) => (
                                    <tr key={slider.key}>
                                        <th scope="row" style={{ width: '5%' }}>{index + 1}</th>
                                        <td><img className='object-cover' src={slider.image?`/images/${slider.image}`:'placeholder/no-image.png'} alt="" style={{ height:'80px' }} /></td>
                                        <td>{slider.title}</td>
                                        <td className='text-truncate-two-lines'>{slider.description}</td>
                                        <td>
                                            <div className="form-check form-switch">
                                                <input
                                                    className="form-check-input"
                                                    type="checkbox"
                                                    role="switch"
                                                    id={`flexSwitchCheck${slider.id}`} // Unique ID for each switch
                                                    checked={slider.status === 1}
                                                    disabled={can.edit_collection_banner === false}
                                                    onChange={() => handleStatusChange(slider.id, slider.status === 0)}
                                                />

                                            </div>

                                        </td>
                                        <td>
                                            {(can.view || can.edit || can.delete) ? (
                                                <>
                                                    {can.edit && (
                                                        <Link href={`/admin/sliders/${slider.id}/edit`} className="ms-2 fs-6 btn btn-outline-primary">
                                                            {/* <i className="ri-edit-line" title="Edit" style={{ verticalAlign: 'middle' }}></i>  */}
                                                            Edit
                                                        </Link>

                                                    )}
                                                    {can.delete && (
                                                        <span
                                                            onClick={() => handleDelete(slider.id)}
                                                            className="ms-2 btn btn-outline-danger"
                                                            style={{ cursor: 'pointer' }}
                                                        >
                                                            {/* <i className="ri-delete-bin-line" title="Delete" style={{ verticalAlign: 'middle' }}></i>  */}
                                                            Delete
                                                        </span>

                                                    )}
                                                </>
                                            ) : (
                                                <><div>No Actions Available</div></>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </>
                        ) : (
                            <tr>
                            
                                <td colSpan={"100%"} className='text-center'>No Data Available</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            {isOpen && <Slider isOpen={isOpen} slider={selectedSlider} closeModal={closeModal} />}
        </>
    );
};

export default SliderTable;

// Function to handle delete action
const handleDelete = (id) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this slider?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(`/admin/sliders/${id}`, {
                preserveState: true, // Optionally preserve the state if needed

                onError: (error) => {
                    // Optionally perform actions on error
                    handleError(error)
                }
            });
        }
    });

};

const handleStatusChange = async (id, newStatus) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to change the status?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!"
    }).then((result) => {
        if (result.isConfirmed) {
            try {
                router.post(`/admin/sliders/status/${id}`, {
                    _method: 'put',
                    status: newStatus ? 1 : 0,
                });
            } catch (error) {
                // Handle error response
                const message = error.response?.data?.message || 'An error occurred while updating the status.';
            }
        }
    });
};


const Slider = ({ isOpen, slider, closeModal }) => {
    if (!slider) return null;

    const handleOverlayClick = (e) => {
        // Close modal only if the overlay (not the modal content) is clicked
        if (e.target.classList.contains("slider-modal-overlay")) {
            closeModal();
        }
    };

    return (
        <div
            className={`slider-modal-overlay ${isOpen ? "show d-flex" : "fade d-none"}`}
            onClick={handleOverlayClick}
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100vw",
                height: "100vh",
                backgroundColor: "rgba(0, 0, 0, 0.5)", // Semi-transparent background
                zIndex: 1050,
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <div
                className="modal-dialog modal-lg"
                role="document"
                style={{
                    width: "100%",
                    maxWidth: "100%", // Optional max-width for the modal content
                    backgroundColor: slider.bg_color_hex || "#fff", // Use slider background color
                    borderRadius: "8px",
                    overflow: "hidden",
                }}
            >
                <div className="modal-content">
                    <div className="modal-header border-0 position-relative" style={{ zIndex: 1051 }}>
                        <button
                            type="button"
                            className="btn-close position-absolute top-0 end-0 m-3 pe-4"
                            aria-label="Close"
                            onClick={closeModal}
                            style={{ filter: "invert(1)", zIndex: 1052, fontSize: "1.5rem" }} // Inverts the default color to white

                        />
                    </div>


                    <div className="modal-body">
                        <div className="container d-flex flex-column justify-content-between flex-md-row align-items-center gap-3 py-4" style={{ paddingLeft: '100px', paddingRight: '100px' }}>
                            <div className="flex-1 text-white col-6">
                                <p className="text-uppercase" style={{ fontSize: '1.2rem' }}>{slider.title_tag}</p>
                                <div className="fw-semibold text-uppercase py-2" style={{ fontSize: '3rem', lineHeight: '3rem' }}>
                                    {slider.title}
                                </div>
                                <p className="pb-3 pt-4">{slider.description}</p>
                                <a href={route("shop")} className="btn text-white px-4 py-2 " style={{ backgroundColor: 'rgb(234 88 12', fontSize: '1.2rem' }}>
                                    {slider.button_text}
                                </a>
                            </div>
                            <div className="flex-1">
                                <img
                                    src={`/images/${slider.image}`}
                                    alt={slider.title}
                                    className="img-fluid"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


