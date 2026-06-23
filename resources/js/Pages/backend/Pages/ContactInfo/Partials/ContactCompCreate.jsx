import { handleError } from "@/Components/HandleToast";
import { router, useForm } from "@inertiajs/react";
import { useState } from "react";
import { CiLocationArrow1, CiMail, CiPhone } from "react-icons/ci";

const ContactCompCreate = ({ toggleCreate }) => {
    const { data, setData, errors } = useForm({
        location: '',
        email: '',
        address: '',
        phone_number: '',
    })

    const handleSave = () => {
        router.post(route('contact-info.store'), data, {
            preserveScroll: true,
            onSuccess: () => {
                toggleCreate()
            },
            onError: (error) => {
                handleError(error)
            }
        })
    }
    return (
        <div className="px-4 border rounded-md">
            <ul className="leading-8 mb-6 md:mb-0">
                <h2 className="font-semibold text-2xl mb-3 border-b">
                    <input
                        type="text"
                        value={data.location}
                        className="border-none text-2xl placeholder:text-gray-700 w-full"
                        placeholder="Enter Location"
                        onChange={e => setData('location', e.target.value)}
                    />
                </h2>
                <li className="flex items-center gap-2">
                    <div className="border-b flex items-center w-full ml-4">
                        <CiPhone className="text-xl" />
                        <input
                            type="text"
                            className="border-none text-sm"
                            value={data.phone_number}
                            placeholder="Enter Phone "
                            onChange={e => setData('phone_number', e.target.value)}
                        />
                    </div>
                </li>
                <li className="flex items-center gap-2">
                    <span className=" border-b flex items-center  w-full ml-4">
                        <CiMail className="text-xl" />
                        <input type="text"
                            className="border-none text-sm"
                            value={data.email}
                            placeholder="Enter Email"
                            onChange={e => setData('email', e.target.value)}
                        />
                    </span>
                </li>
                <li className="flex items-center gap-2">
                    <span className=" border-b flex items-center w-full ml-4">
                        <CiLocationArrow1 className="text-xl" />
                        <input type="text"
                            className="border-none text-sm"
                            value={data.address}
                            placeholder="Enter Address"
                            onChange={e => setData('address', e.target.value)}
                        />
                    </span>
                </li>
            </ul>
            <div className="my-4 flex gap-4">
                <button className="w-1/2 border border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 py-1 px-3 rounded" onClick={handleSave}>Save</button>
                <button className="w-1/2 border border-red-600 hover:bg-red-600 hover:text-white text-red-600  py-1 px-3 rounded" onClick={toggleCreate}>Cancel</button>
            </div>
        </div>
    );
}

export default ContactCompCreate;