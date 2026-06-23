import React, { useState } from "react";
import Rating from "@mui/material/Rating";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const ReviewComp = ({ review }) => {
  const [value, setValue] = useState(review.rating);
  const [isOpen, setIsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleImageClick = (index) => {
    setCurrentImageIndex(index);
    setIsOpen(true);
  };


  return (
    <>
      <div className="border border-gray-300 rounded shadow p-5 h-full">
        <div className="flex items-center justify-between">
          <div className="flex gap-3 items-center mb-5">
            <div>
              <i>
                <img
                  src={review.customer?.image ? `/images/${review.customer.image}` : '/placeholder/no-user.webp'}
                  alt="review image"
                  className="size-12 object-cover rounded-full"
                />
              </i>
            </div>
            <div className="leading-3">
              <h3 className="text-xl font-medium">{review.customer.full_name}</h3>
              <p>{review?.created_at
                ? new Date(review.created_at).toLocaleDateString('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                })
                : 'N/A'}</p>
            </div>
          </div>

          <div>
            <Rating name="simple-controlled" value={review.rating} readOnly />
          </div>

        </div>

        <div>
          <p>
            "{review.review}"
          </p>
          {review?.images?.length > 0 && (

            <div className="flex gap-2 pt-5">
              {review?.images.map((img, index) => (
                <img
                  key={index}
                  src={`/images/${img}`}
                  alt={`review image ${index}`}
                  className="size-16 cursor-pointer object-contain"
                  onClick={() => handleImageClick(index)}
                />
              ))}
            </div>
          )}
        </div>
        {isOpen && (
          <Lightbox
            open={isOpen}
            close={() => setIsOpen(false)}
            slides={review.images.map((src) => ({ src: `/images/${src}` }))}
            index={currentImageIndex}
            onIndexChange={setCurrentImageIndex}
          />
        )}
      </div>
    </>
  );
};

export default ReviewComp;
