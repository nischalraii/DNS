import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ImageSelector = ({ dbImage, handleImageChange }) => {
    const [defaultImage, setDefaultImage] = useState(dbImage); // Default image path
    const [images, setImages] = useState([]); // List of all images
    const [isModalOpen, setIsModalOpen] = useState(false); // Modal visibility

    // Fetch images from the backend
    const fetchImages = async () => {
        try {
            const response = await axios.get('/api/about-images');
            setImages(response.data);
            console.log(response);
            
        } catch (error) {
            console.error('Error fetching images:', error);
        }
    };

    useEffect(() => {
        fetchImages();
    }, []);

    // Open modal
    const openModal = () => {
        setIsModalOpen(true);
    };

    // Close modal
    const closeModal = () => {
        setIsModalOpen(false);
    };

    // Handle image selection
    const selectImage = (image) => {
        setDefaultImage(image); // Set the selected image as default
        handleImageChange(image);
        closeModal(); // Close the modal
    };

    return (
        <div className="flex flex-col items-center">
            {/* Display default image */}
            <img
                src={defaultImage?`/frontend/images/about/${defaultImage}`:'/placeholder/no-image.png'}
                alt="Default"
                className="cursor-pointer size-16 mb-4 mx-auto object-cover rounded-lg shadow-md hover:opacity-90"
                onClick={openModal}
            />

            {/* Modal for image selection */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[10000]">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-4/5 max-w-2xl">
                        <h2 className="text-lg font-semibold mb-4">Select an Image</h2>
                        <div className="flex flex-wrap gap-4">
                            {images.map((image, index) => (
                                <img
                                    key={index}
                                    src={`/frontend/images/about/${image}`}
                                    alt={`Option ${index}`}
                                    className="cursor-pointer w-32 h-32 object-cover rounded-lg shadow-md hover:opacity-80 "
                                    onClick={() => selectImage(image)}
                                />
                            ))}
                        </div>
                        <button
                            onClick={closeModal}
                            className="mt-6 px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImageSelector;
