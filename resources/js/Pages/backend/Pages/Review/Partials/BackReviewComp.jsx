import { Rating } from '@mui/material';
import React, { useState } from 'react';
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const BackReviewComp = ({item}) => {

        const [isOpen, setIsOpen] = useState(false);
        const [currentImageIndex, setCurrentImageIndex] = useState(0);
    
        const handleImageClick = (index) => {
            setCurrentImageIndex(index);
            setIsOpen(true);
        };

    return (
        <div className="flex border rounded border-gray-300 shadow relative">
            <div className="w-[30%]">
                <img
                    src={item?.order_item?.product?.all_images[0] ? `/images/${item?.order_item?.product?.all_images[0]}` : '/placeholder/no-image.png'}
                    alt={item?.product?.name}
                    className="w-[20vh] h-full object-cover rounded-l"
                />
            </div>

            <div className="w-[80%]">
                <div className=" rounded shadow p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex gap-3 items-center mb-5">
                            <div>
                                <i>
                                    <img
                                        src={item.customer?.image ? `/images/${item.customer.image}` : '/placeholder/no-user.webp'}
                                        alt="review image"
                                        className="size-12 object-cover rounded-full"
                                    />
                                </i>
                            </div>
                            <div className="leading-3">
                                <h3 className="text-xl font-medium">{item.customer.full_name}</h3>
                                <p>{item?.created_at
                                    ? new Date(item.created_at).toLocaleDateString('en-GB', {
                                        day: '2-digit',
                                        month: 'short',
                                        year: 'numeric',
                                    })
                                    : 'N/A'}</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <p>
                            "{item.review}"
                        </p>
                        {item?.images.length > 0 && (

                            <div className="flex gap-2 pt-5">
                                {item?.images.map((img, index) => (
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
                    <div className='pt-4'>
                        <Rating name="simple-controlled" value={item.rating} readOnly />
                    </div>
                    {isOpen && (
                        <Lightbox
                            open={isOpen}
                            close={() => setIsOpen(false)}
                            slides={item.images.map((src) => ({ src: `/images/${src}` }))}
                            index={currentImageIndex}
                            onIndexChange={setCurrentImageIndex}
                        />
                    )}
                </div>
            </div>
        </div>
    )
}

export default BackReviewComp