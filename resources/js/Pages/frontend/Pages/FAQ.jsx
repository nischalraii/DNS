import React from "react";
import Faq from "react-faq-component";
import { HiOutlineArrowUpRight } from "react-icons/hi2";
import FAQBanner from "../Components/ForFAQ/FAQBanner";
import { Link } from '@inertiajs/react';
import GuestLayout from "@/Layouts/frontend/GuestLayout";

const FAQ = ({data}) => {

  return (
    <>
      <GuestLayout>
        <FAQBanner />
        <div className="container mt-14 flex md:flex-row flex-col-reverse gap-14 items-center px-4 md:px-0">
          <div className="md:w-[60%]">
            <h2 className="font-medium text-4xl">Question's</h2>
            <Faq data={data} />
          </div>

          <div className="md:w-[40%]">
            <div className="border border-gray-300 shadow rounded p-10 pb-12">
              <h2 className="text-2xl font-medium">Have a question</h2>
              <p className="py-5">If you have an issue or question that requires immediate assistance, you can click the button below to chat live with a Customer Service representative.</p>
              <p className="pb-8">Please allow 06 - 12 business days from the time your package arrives back to us for a refund to be issued.</p>
              <Link href="/contact">
                <button className="p-2 px-4 bg-black text-white rounded flex items-center gap-2">Contact us<HiOutlineArrowUpRight className="text-sm" /></button>
              </Link>
            </div>
          </div>
        </div>
      </GuestLayout>
    </>
  );
};

export default FAQ;
