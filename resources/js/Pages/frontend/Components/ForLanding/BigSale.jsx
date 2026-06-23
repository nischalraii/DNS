import React from "react";
import { GoArrowUpRight } from "react-icons/go";
import { Link } from '@inertiajs/react';

const BigSale = ({ advertisementBanner }) => {
  return (
    <>
      {advertisementBanner && (
        <>
          <div className=' md:bg-center bg-fixed bg-left-top bg-cover'
            style={{
              backgroundImage: advertisementBanner?.image
                ? `url(/images/${advertisementBanner?.image})`
                : `url(/placeholder/1920x820.jpg)`,
            }}
          >
            <div className="bg-black bg-opacity-50 text-center uppercase text-white py-16 md:py-32 bg-fixed">
              <p className="text-xs font-semibold">{advertisementBanner.tag}</p>
              <h2 className="text-4xl md:text-6xl font-bold py-5">{advertisementBanner.title}</h2>
              <p className="pb-12">{advertisementBanner.subtitle}</p>
              {advertisementBanner.title && (
                <Link href={advertisementBanner.link}>
                  <button className="group uppercase p-3 px-7 border border-white flex items-center gap-2 mx-auto font-medium text-sm rounded-md">shop now <GoArrowUpRight className="text-xl group-hover:rotate-45 duration-300" /></button>
                </Link>
              )}
            </div>
          </div>

        </>
      )}
    </>
  );
};

export default BigSale;
