import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import { Link } from '@inertiajs/react';

const Banner = ({ promotions }) => {

  const firstBanner = promotions[0]
  const secondBanner = promotions[1]

  return (
    <>
      <div className="container md:flex gap-5 px-4 md:px-0">
        {(firstBanner.image || firstBanner.title) ? (
          <div className='flex-1 rounded-lg mb-5 md:mb-0 bg-cover bg-center'
            style={{
              backgroundImage: firstBanner?.image
                ? `url(/images/${firstBanner?.image})`
                : `url(/placeholder/750x480.jpg)`,
            }}
          >
            <div className="uppercase text-white p-8 md:p-12 pt-44 md:pt-52 relative">
              <p className="text-xs font-medium">{firstBanner?.tag}</p>
              <h2 className="py-5 text-4xl font-bold italic w-2/3">
                {firstBanner?.title}
              </h2>
              {firstBanner.title && (
                <Link href={firstBanner?.link ?? '/shop'}>
                  <button className="group uppercase text-sm font-medium flex items-center gap-2 border-b-2 pb-1 hover:border-orange-500 hover:text-orange-500 duration-200">
                    shop now
                    <GoArrowUpRight className="text-xl group-hover:rotate-45 duration-300" />
                  </button>
                </Link>

              )}
            </div>
          </div>
        ) : (
          <div className="flex-1">
          </div>
        )}


        {(secondBanner.image || secondBanner?.title) ? (

          <div className='flex-1 rounded-lg bg-center md:bg-auto bg-cover'
            style={{
              backgroundImage: secondBanner?.image
                ? `url(/images/${secondBanner?.image})`
                : `url(/placeholder/750x480.jpg)`,
            }}
          >
            <div className="uppercase text-white p-8 md:p-12 pt-44 md:pt-52 relative">
              <p className="text-xs font-medium">{secondBanner?.tag ?? "demo tag"}</p>
              <h2 className="py-5 text-4xl font-bold italic w-2/3">
                {secondBanner?.title ?? 'this is demo title you can use'}
              </h2>

              {secondBanner.title && (

                <Link href={secondBanner?.link ?? '/shop'}>
                  <button className="group uppercase text-sm font-medium flex items-center gap-2 border-b-2 pb-1 hover:border-orange-500 hover:text-orange-500 duration-200">
                    shop now
                    <GoArrowUpRight className="text-xl group-hover:rotate-45 duration-300" />
                  </button>
                </Link>
              )}
            </div>
          </div>
        ):(
          <div className="flex-1"></div>
        )}
      </div>
    </>
  );
};

export default Banner;
