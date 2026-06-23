import { Link } from '@inertiajs/react'
import React from 'react'

const Recomended = ({ recommendations }) => {

  return (
    <>
      <div className="container px-4 md:px-0 pt-20">
        <h1 className="text-xl font-medium uppercase pb-1 text-center">
          You May Also Like
        </h1>
        <div className="flex items-center gap-3 justify-center pb-8">
          <hr className="w-14 border border-gray-300" />
          <img src="/images/for-title.png" alt="" />
          <hr className="w-14 border border-gray-300" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {recommendations.map((product, index) => (
            <Link href={route('productDetail', product.slug)}>
              <div key={index} >
                <img
                  src={product.images ? `/images/${product.images[0]}` : '/placeholder/880x880.jpg'}
                  alt={product?.name}
                  className="aspect-[3/3] object-cover rounded-lg"
                />
                <div className="p-1 pt-3">
                  <p className="leading-5 pb-1">{product?.name}</p>
                  <div className="flex gap-4">
                    {product?.price_after_discount !== product?.price ? (
                      <>
                        <p className="text-gray-500">
                          <strike>Rs. {product?.price}</strike>
                        </p>
                        <p className="font-semibold text-red-500">
                          Rs. {product?.price_after_discount}
                        </p>
                      </>
                    ) : (
                      <p className="font-semibold text-red-500">
                        Rs. {product?.price}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}

export default Recomended