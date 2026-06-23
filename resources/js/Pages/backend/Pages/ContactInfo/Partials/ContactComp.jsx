import { handleError } from "@/Components/HandleToast";
import { router, useForm } from "@inertiajs/react";
import { useState } from "react";
import { CiLocationArrow1, CiMail, CiPhone } from "react-icons/ci";
import Swal from "sweetalert2";

const ContactComp = ({ contact }) => {
    const { data, setData, errors } = useForm({
        location: contact?.location || '',
        email: contact?.email || '',
        address: contact?.address || '',
        phone_number: contact?.phone_number || '',
    })
    const [isEditing, setIsEditing] = useState(false);

    const toggleEdit = () => {
        setIsEditing(!isEditing);
    }

    const resetData = () => {
        setData({
            location: contact?.location || '',
            email: contact?.email || '',
            address: contact?.address || '',
            phone_number: contact?.phone_number || '',
        })
    }

    const handleEditSave = () => {

        router.put(route('contact-info.update', contact.id), data, {
            preserveScroll: true,
            onSuccess: () => {
                toggleEdit()
            },
            onError: (error) => {
                handleError(error);
            }
        })
    }

    const handleDelete = () => {
        Swal.fire
            ({
                title: 'Are you sure?',
                text: 'You will not be able to recover this contact info after deletion.',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Yes, delete it!',
            })
            .then((result) => {
                if (result.value) {
                    router.delete(route('contact-info.destroy', contact.id), {
                        preserveScroll: true,
                        onSuccess: () => {
                            router.push(route('contact-info.index'))
                        },
                        onError: (error) => {
                            handleError(error);
                        }
                    })
                }
            })

    }

    const setAsMain = () => {
        router.put(route('contact-info.update-main', contact.id), {}, {
            preserveScroll: true,
            onError: (error) => {
                handleError(error);
            }
        })
    }

    return (
        <>
            {isEditing ? (
                <>
                    <div className="relative px-4 border rounded-md">
                        <ul className="leading-8 mb-6 md:mb-0">
                            <h2 className="font-semibold text-2xl mb-3 border-b">
                                <input
                                    type="text"
                                    value={data.location}
                                    className="border-none text-2xl w-full"
                                    placeholder="Enter Location"
                                    onChange={e => setData('location', e.target.value)}
                                />
                            </h2>
                            <li className="flex items-center gap-2">
                                <div className="border-b flex items-center w-full ml-4">
                                    <CiPhone className="text-xl" />
                                    <input
                                        type="text"
                                        className="border-none text-sm w-full"
                                        value={data.phone_number}
                                        placeholder="Enter Phone"
                                        onChange={e => setData('phone_number', e.target.value)}
                                    />
                                </div>
                            </li>
                            <li className="flex items-center gap-2">
                                <span className=" border-b flex items-center  w-full ml-4">
                                    <CiMail className="text-xl" />
                                    <input type="text"
                                        className="border-none text-sm w-full"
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
                                        className="border-none text-sm w-full"
                                        value={data.address}
                                        placeholder="Enter Address"
                                        onChange={e => setData('address', e.target.value)}
                                    />
                                </span>
                            </li>
                        </ul>
                        <div className="my-4 flex gap-4">
                            <button className="w-1/2 border border-blue-600 hover:bg-blue-600 hover:text-white text-blue-600 py-1 px-3 rounded" onClick={handleEditSave}>Save</button>
                            <button className="w-1/2 border border-red-600 hover:bg-red-600 hover:text-white text-red-600  py-1 px-3 rounded" onClick={() => { resetData(); toggleEdit(); }}>Cancel</button>
                        </div>
                    </div >
                </>
            ) : (
                <div className={`relative rounded-md border ${contact?.main === 1 ? 'border-blue-300' : ''}`}>
                    <ul className="leading-8 mb-6 md:mb-0  p-4">
                        <h2 className="font-semibold text-2xl pb-3">{data.location}</h2 >
                        <li className="flex items-center gap-2"><CiPhone />{data.phone_number}</li>
                        <li className="flex items-center gap-2"><CiMail />{data.email}</li>
                        <li className="flex items-center gap-2"><CiLocationArrow1 />{data.address}</li>
                    </ul >
                    <div className="absolute top-5 right-4 flex gap-2">
                        <button className="text-blue-500 border-b border-blue-500" onClick={toggleEdit}>Edit</button>
                        <button className="text-red-500 border-b border-red-400" onClick={handleDelete}>Delete</button>
                    </div>
                    {contact?.main === 0 ? (
                        <div className="flex justify-center border border-blue-500 mx-4 mb-4 text-blue-700 p-1 cursor-pointer rounded-md" onClick={setAsMain}>
                            <button>Set as main</button>
                        </div>
                    ) : (
                        <div className="flex justify-center border border-blue-500 mx-4 mb-4 p-1 bg-blue-500 text-white rounded-md">
                            <button disabled={true}>Main Contact Info</button>
                        </div>
                    )}
                </div >
            )}
        </>
    );
}

export default ContactComp;