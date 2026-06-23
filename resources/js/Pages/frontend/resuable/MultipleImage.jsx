import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { RxCross1 } from "react-icons/rx";
import { PiUploadSimpleLight } from "react-icons/pi";

const MultipleImage = ({ image, setImage, title, imageNum }) => {
  const onDrop = useCallback(
    (acceptedFiles) => {
      setImage((prevImages) => [...prevImages, ...acceptedFiles]); // Store File objects directly
    },
    [setImage]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/jpeg": [], "image/png": [], "image/gif": [] },
    multiple: true,
  });

  const handleDeleteImage = (index) => {
    setImage((prevImages) => prevImages.filter((_, idx) => idx !== index));
  };

  return (
    <section>
      {/* Conditionally render the Dropzone if less than the max number of images */}
      {image.length < imageNum && (
        <div
          {...getRootProps()}
          className={`border-2 border-gray-300 h-[4rem] border-dashed rounded-xl py-2 px-5 content-center text-center cursor-pointer ${
            isDragActive ? "bg-gray-100" : ""
          }`}
        >
          <input {...getInputProps()} required />
          <div className="flex items-center gap-2 justify-center">
            <PiUploadSimpleLight className="text-2xl" />
            <p className="font-poppins font-[500]">
              Drag drop here or click to upload.
            </p>
          </div>
        </div>
      )}

      {/* Preview Uploaded Images */}
      <div className="mt-[1.3rem] grid grid-cols-3 gap-5">
        {image?.map((file, idx) => (
          <div key={idx} className="relative z-[15] h-[5rem] w-full">
            <img
              src={URL.createObjectURL(file)} // Create a temporary URL for the file
              className="rounded-lg h-full w-full object-contain border border-gray-400 object-cover"
              alt="Preview"
            />
            <RxCross1
              className="text-2xl bg-black/50 backdrop-blur-lg text-white absolute top-2 right-2 p-1.5 rounded-md cursor-pointer"
              onClick={() => handleDeleteImage(idx)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MultipleImage;
