import { BsArrowRight } from "react-icons/bs";
import { Link } from '@inertiajs/react';
import ReviewComp from '../ForReview/ReviewComp';

const Review = ({ product }) => {

  return (
    <>
      <div className='container px-4 md:px-0'>
        <div className='mb-10 flex justify-between border-b border-gray-300 pb-2'>
          <h2 className='font-medium text-xl uppercase'>Review</h2>
          {product.review.length > 0 && (

            <Link href={route('allReviews', product.key)}>
              <button className='flex items-center gap-1 group'>View All <BsArrowRight className='group-hover:-rotate-45 duration-200' /></button>
            </Link>
          )}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 justify-between gap-5">
          {product.review.length > 0 ? product?.review.map((review, index) => (
            <div key={index} >
              <ReviewComp review={review} />
            </div>
          )) : (
            <div className="text-3xl text-gray-700 text-center col-span-3 font-bold">
              No Reviews Yet
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Review