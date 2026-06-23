import React, { useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { RxCross1 } from "react-icons/rx";
import { PiUploadSimpleLight } from "react-icons/pi";

const ProfileImage = ({ image,setFrontImage, setImage, title, imageNum ,toggleRemoved }) => {
  const onDrop = useCallback(
    (acceptedFiles) => {
      acceptedFiles.forEach((file) => {
        
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = reader.result;
          setFrontImage((prevImages) => [...prevImages, base64String]);
          setImage((prevImages) => [...prevImages, file]);
          toggleRemoved();
        };

        if (file) {
          reader.readAsDataURL(file);
        }
      });
    },
    [image]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/jpeg": [], "image/png": [], "image/gif": [] },
    multiple: true,
  });

  const handleDeleteImage = (index) => {
    setFrontImage((prevImages) => prevImages.filter((_, idx) => idx !== index));
    setImage((prevImages) => prevImages.filter((_, idx) => idx !== index));
    toggleRemoved();
  };
  return (
    <section>
      {/* Conditionally render the Dropzone if no image has been uploaded */}
      {image.length < imageNum && (
        <div
          {...getRootProps()}
          className={`border-2 border-gray-300 h-full border-dashed rounded-xl py-7 px-5 content-center text-center cursor-pointer ${
            isDragActive ? "bg-gray-100" : ""
          }`}
        >
          <input {...getInputProps()} required />
          <div className="flex items-center gap-2 justify-center">
            <i className="">
              <PiUploadSimpleLight className="text-2xl" />
            </i>
            {/* <p className=" font-poppins font-[500]">
              Drag drop here or click to upload.
            </p> */}
          </div>
        </div>
      )}

      {/* Preview Uploaded Image */}
      <div className=" gap-5">
        {image?.map((item, idx) => (
          <div key={idx} className="relative z-[15] h-[5rem] w-[5rem] mx-auto flex items-start">
            <img
              src={item}
              className="rounded-full h-full object-cover border border-gray-400"
              alt="Preview"
            />
            <RxCross1
              className="text-2xl bg-black/50 backdrop-blur-lg text-white absolute -top-3 -right-6  p-1.5 rounded-md cursor-pointer"
              onClick={() => handleDeleteImage(idx)}
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProfileImage;
