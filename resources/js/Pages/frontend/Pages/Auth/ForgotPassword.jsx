import { handleError } from "@/Components/HandleToast";
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import { Link, router } from "@inertiajs/react";
import React, { useState } from "react";

const EmailVerification = () => {

    const [email,setEmail] = useState('');

    const handleSubmit = () => {
        router.post(route('password.email'),{email:email},{
            onError:(error)=>{
                handleError(error)
            }
        })

    };

    return (
        <>
            <GuestLayout>
                <div className="container pt-14 md:w-[50%] lg:w-[30%] px-4 md:px-0">
                    <div>
                        <img
                            src="/frontend/images/forgotpassword/image1.webp"
                            alt=""
                            className="w-[50%] mx-auto pb-5"
                        />
                    </div>
                    <div>
                        <h1 className="text-center font-medium text-2xl mb-2">
                            Forget Password?
                        </h1>
                        <p className="mb-8 font-light">
                            Don't worry! It happens. Please enter the email associated with
                            your account.
                        </p>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-5">
                                <label htmlFor="" className="uppercase text-sm">
                                    Email*
                                </label>{" "}
                                <br />
                                <input
                                    type="text"
                                    value={email}
                                    onChange={e=>setEmail(e.target.value)}
                                    className="p-2 border rounded border-gray-300 w-full"
                                    placeholder="Enter email"
                                    required
                                />
                            </div>
                            <button
                                type="button"
                                className="uppercase text-sm p-2 border border-black bg-black text-white w-full rounded hover:bg-white hover:text-black duration-300"
                                onClick={handleSubmit}
                            >
                                Send Verification Code
                            </button>
                        </form>
                        <Link to="/Login">
                            <button className="underline underline-offset-2 font-light text-end w-full mt-4 mx-auto">
                                Back to Login?
                            </button>
                        </Link>
                    </div>
                </div>
            </GuestLayout>
        </>
    );
};

export default EmailVerification;
