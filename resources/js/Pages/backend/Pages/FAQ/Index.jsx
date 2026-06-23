import AuthenticatedLayout from "@/Layouts/backend/AuthenticatedLayout";
import { Head, Link } from "@inertiajs/react";
import { useState } from "react";
import CreateFAQ from "./Partials/CreateFAQ";
import FaqComp from "./Partials/FAQComp";

export default function Index({ data, can }) {

    return (
        <>
            <AuthenticatedLayout>
                <Head title="FAQs" />
                <div className="d-md-flex align-items-center justify-content-between mb-4">
                    <div>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href='#' className='text-primary'>CMS</Link></li>
                            <li className="breadcrumb-item active"><Link href='#' className='text-primary'>Pages</Link></li>
                            <li className="breadcrumb-item active">FAQs</li>
                        </ol>
                        <h4 className="main-title mb-0">Frequently Asked Questions</h4>
                        <p className="text-secondary mt-3 w-70 msg-bubble">Manage all the Frequently Asked Questions(FAQs) about your store and website. With FAQ Management user can create a new FAQ question and answer as well as edit and delete it as required. </p>
                    </div>
                </div>
                {/* <Link href="/admin/faqs/create" className="btn btn-primary items-center"><i className='ri-add-circle-line fs-18 me-2 inline-flex items-center lh-1'></i>Create FAQ Question</Link> */}

                <div className="md:w-[60%] mt-4 bg-white shadow-md p-4 rounded-lg">
                    {/* {data.rows.length > 0 ? ( */}
                    <>
                        {data.map((data) => {
                            return (
                                <FaqComp data={data} can={can}/>
                            );
                        })}
                        {can.create && (
                            <CreateFAQ />
                        )}
                    </>
                    {/* ) : (
                        <div>
                            No FAQs added yet.
                        </div>
                    )} */}
                </div>
            </AuthenticatedLayout>
        </>
    );
}


