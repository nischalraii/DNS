import { useState, useRef, useEffect } from 'react';

export default function ImageUploader({ onImageSelect, initialImage }) {
    const [previewUrl, setPreviewUrl] = useState(null); // Initialize with null
    const [dragging, setDragging] = useState(false); // To track drag-over state
    const fileInputRef = useRef(null); // Ref for the hidden file input

    useEffect(() => {
        if (initialImage) {
            const url = `/images/${initialImage}`;
            setPreviewUrl(url);
        } else {
            setPreviewUrl(null);
        }
    }, [initialImage]);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            try {
                const resizedFile = await resizeImage(file);  // Get resized Blob
                const previewUrl = URL.createObjectURL(resizedFile);  // Generate object URL

                setPreviewUrl(previewUrl); // Set the preview URL to state
                onImageSelect(resizedFile); // Pass the resized file to the parent form
            } catch (error) {
                console.error("Error resizing image:", error);
            }
        }
    };

    const handleDrop = async (e) => {
        e.preventDefault();
        setDragging(false);
        const file = e.dataTransfer.files[0];

        if (file) {
            const resizedFile = await resizeImage(file);
            const previewUrl = URL.createObjectURL(resizedFile); // Generate preview URL
            setPreviewUrl(previewUrl); // Set preview URL
            onImageSelect(resizedFile); // Pass resized file to parent form
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setDragging(false);
    };

    const handleClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click(); // Trigger click on the hidden file input
        }
    };

    const resizeImage = (file) => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            const reader = new FileReader();

            reader.onload = (e) => {
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const ctx = canvas.getContext('2d');

                    const MAX_WIDTH = 1600; // Set your desired max width
                    const MAX_HEIGHT = 800; // Set your desired max height

                    let width = img.width;
                    let height = img.height;

                    if (width > height) {
                        if (width > MAX_WIDTH) {
                            height = Math.round((height *= MAX_WIDTH / width));
                            width = MAX_WIDTH;
                        }
                    } else {
                        if (height > MAX_HEIGHT) {
                            width = Math.round((width *= MAX_HEIGHT / height));
                            height = MAX_HEIGHT;
                        }
                    }

                    canvas.width = width;
                    canvas.height = height;

                    ctx.drawImage(img, 0, 0, width, height);

                    // Convert to Blob or File and resolve
                    canvas.toBlob((blob) => {
                        resolve(blob);
                    }, file.type || 'image/jpeg'); // Use the original image type
                };
                img.src = e.target.result;
            };

            reader.onerror = (error) => reject(error);
            reader.readAsDataURL(file);
        });
    };

    return (
        <div className="mb-2">
            <label htmlFor="imageUpload" className="form-label">Upload Image</label>
            <div
                className={`border p-2 flex justify-center ${dragging ? 'bg-light' : ''}`}
                onClick={handleClick}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                style={{ cursor: 'pointer' }}
            >
                {previewUrl ? (
                    <img
                        src={previewUrl}
                        alt="Image Preview"
                        className="img-fluid img-thumbnail"
                        style={{ maxHeight: '200px' }}
                    />
                ) : (
                    <p>Drag & Drop your image here, or click to select</p>
                )}

                <input
                    type="file"
                    ref={fileInputRef}
                    accept="image/*"
                    className="form-control d-none"
                    onChange={handleFileChange}
                />
            </div>
        </div>
    );
}
