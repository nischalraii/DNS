import React, {  useState } from "react";
import { Modal, Rating, TextField } from "@mui/material";
import { MdOutlineClose } from "react-icons/md";
import MultipleImage from "../../resuable/MultipleImage";
import { router } from "@inertiajs/react";
import { handleError } from "@/Components/HandleToast";

const ReviewPopModal = ({ open, handleClose, item }) => {
  const [rating, setRating] = useState(0);
  const [image, setImage] = useState([]); // Store uploaded files
  const [reviewText, setReviewText] = useState("");

  const handleSubmit = () => {
    // Create a FormData object to send file data
    const formData = new FormData();
    formData.append("rating", rating);
    formData.append("review", reviewText);

    // Append each file from the `image` array to the FormData
    image.forEach((img, index) => {
      formData.append(`images[${index}]`, img);
    });

    // Send the FormData using Inertia.js
    router.post(
      route("review.store", item.id),
      formData,
      {
        onSuccess: () => {
          handleClose(); // Close the modal on success
        },
        onError: (error) => {
          handleError(error)
        },
        headers: {
          "Content-Type": "multipart/form-data", // Ensure correct header for file uploads
        },
      }
    );
  };


  return (
    <Modal open={open} onClose={handleClose} className="px-4 md:px-0">
      <div className="p-4 bg-white rounded-md shadow-lg mx-auto mt-8 md:max-w-md relative">
        <h2 className="border-b pb-1 mb-4">Write Review</h2>
        <div className="flex gap-1 border rounded border-gray-300 relative">
          <div>
            <img
              src={
                item?.product?.all_images[0]
                  ? `/images/${item?.product?.all_images[0]}`
                  : "/placeholder/no-image.png"
              }
              alt={item?.product?.name}
              className="size-32 object-cover rounded-md"
            />
          </div>
          <div className="p-3">
            <h2 className="font-medium line-clamp-2">{item?.product?.name}</h2>
            <p>Rs. {item?.unit_price}</p>
          </div>
          <div className="absolute -bottom-2 right-2 md:flex gap-2 hidden">
            <div>
              <p>Overall Rating: </p>
            </div>
            <div>
              <Rating
                name="product-rating"
                value={rating}
                onChange={(event, newValue) => setRating(newValue)}
                className="mb-4"
              />
            </div>
          </div>
        </div>
        <div className="flex my-3 md:hidden">
          <div>
            <p>Overall Rating: </p>
          </div>
          <div>
            <Rating
              name="product-rating"
              value={rating}
              onChange={(event, newValue) => setRating(newValue)}
              className="mb-4"
            />
          </div>
        </div>

        <div className="mt-5">
          <TextField
            label="Write your review"
            multiline
            rows={5}
            variant="outlined"
            fullWidth
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
        </div>

        <div className="mt-4">
          {/* Pass image state to the MultipleImage component */}
          <MultipleImage image={image} setImage={setImage} imageNum={3} />
          <button
            onClick={handleSubmit}
            className="p-2 w-full bg-black text-white rounded-lg mt-3"
          >
            Submit
          </button>
        </div>

        <button
          onClick={handleClose}
          className="p-1 text-lg rounded-full bg-white absolute -top-3 -right-3 border border-black"
        >
          <MdOutlineClose />
        </button>
      </div>
    </Modal>
  );
};

export default ReviewPopModal;
