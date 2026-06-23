import { handleError } from "@/Components/HandleToast";
import ImageUploader from "@/Components/ImageUploader";
import { router, useForm } from "@inertiajs/react";
import { useEffect } from "react";
import { BsArrowRight } from "react-icons/bs";

const FirstAboutModal = ({ isOpen, toggleEdit, selectedSection }) => {
    const { data, setData } = useForm({
        title: selectedSection?.title || "",
        description: selectedSection?.description || "",
        image: null,
    });

    useEffect(() => {
        if (selectedSection) {
            const description = selectedSection?.description ?? "Fallback Description";
            const title = selectedSection?.title ?? "Fallback Title";

            setData((prevData) => ({
                ...prevData,
                title: title,
                description: description
            }));
        }
    }, [selectedSection]);

    const handleImageSelect = (file) => {
        setData('image', file);
    };

    const handleSubmit = () => {

        const formData = new FormData;


        formData.append('_method', "PUT")
        formData.append('title', data.title)
        formData.append('description', data.description)
        if (data.image) {
            formData.append('image', data.image)
        }

        router.post(route('about-us.update', "first"), formData, {
              onSuccess:()=>{
                toggleEdit();
            },
            onError: (error) => {
                handleError(error);
            }
        })
    }



    if (!isOpen) return null;

    return (
        <>
            <div className={`modal fade ${isOpen ? "show" : ""}`} tabIndex="-1" style={{ display: isOpen ? "block" : "none" }}>
                <div className="modal-dialog modal-dialog-centered modal-md">
                    <div className="modal-content">
                        {/* Modal Header */}
                        <div className="modal-header">
                            <h5 className="modal-title">Edit Your Section</h5>
                            <button type="button" className="btn-close" onClick={toggleEdit}></button>
                        </div>

                        {/* Modal Body */}
                        <div className="modal-body">
                            <div>
                                <ImageUploader initialImage={selectedSection?.image} onImageSelect={handleImageSelect} />
                            </div>

                            {/* Header Input */}
                            <div className="mb-3">
                                <label htmlFor="headerInput" className="form-label text-sm fw-bold">
                                    Header
                                </label>
                                <input
                                    type="text"
                                    id="headerInput"
                                    className="form-control"
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    placeholder="Enter Header"
                                />
                            </div>

                            {/* Description Input */}
                            <div className="mb-3">
                                <label htmlFor="descriptionInput" className="form-label text-sm fw-bold">
                                    Description
                                </label>
                                <textarea
                                    id="descriptionInput"
                                    className="form-control"
                                    rows="4"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    placeholder="Enter Description"
                                ></textarea>
                            </div>

                            {/* Action Buttons */}
                            <div className="d-flex gap-3">
                                <button onClick={handleSubmit} className="btn btn-primary d-flex justify-content-between align-items-center w-100">
                                    Update Details
                                    <BsArrowRight className="ms-2" />
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-outline-dark d-flex justify-content-between align-items-center w-100"
                                    onClick={toggleEdit}
                                >
                                    Cancel
                                    <BsArrowRight className="ms-2" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {isOpen && <div className="modal-backdrop fade show"></div>}
        </>
    );
};

export default FirstAboutModal;
