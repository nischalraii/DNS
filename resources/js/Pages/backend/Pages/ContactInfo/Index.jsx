
import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { handleError } from '@/Components/HandleToast';
import { CiCirclePlus, CiLocationArrow1, CiMail, CiPhone } from 'react-icons/ci';
import ContactComp from './Partials/ContactComp';
import ContactCompCreate from './Partials/ContactCompCreate';

export default function Index({ contacts, can }) {


    const [isCreate, setIsCreate] = useState(false);

    const toggleIsCreate = () => {
        setIsCreate(!isCreate);
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        router.put(route('contact-info.update'), data, {
            onSuccess: () => setIsEditing(false),
            onError: (error) => {
                handleError(error);
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href="#">Configuration</Link></li>
                        <li className="breadcrumb-item active"><Link href={route('admin.settings')}>System Settings</Link></li>
                        <li className="breadcrumb-item active">Contact Info</li>
                    </ol>
                    <h4 className="main-title mb-0">Contact Info Management</h4>
                    <p className="text-secondary mt-3 w-4/5 msg-bubble">Manage contact information for your website. Manage contact information for your website. Manage contact information for your website.</p>
                </div>
            </div>

            {/* <button className={`mb-5 flex btn ${isEditing ? 'btn-danger' : 'btn-primary'}`} onClick={() => setIsEditing(!isEditing)}>
                {isEditing ? <><i className='ri-close-line me-2' />Cancel Editing</> : <><i className='ri-edit-line me-2' />Edit Contact Information</>}
            </button> */}
            <div className="md:w-2/3 card card-body card-settings bg-white">
                <h1 className="text-4xl font-semibold mt-4 mb-6 pl-4">Our Locations</h1>
                {contacts.length < 1 && (
                    <div className="text-center text-secondary my-5">
                        <h4>No Contact Information Available</h4>
                    </div>
                )}
                <div className=' grid grid-cols-2 gap-5 p-4'>

                    {contacts.length > 0 && contacts.map((contact, index) => (
                        <ContactComp contact={contact} can={can} />
                    ))
                    }

                    {isCreate ? (
                        <>
                            <ContactCompCreate toggleCreate={toggleIsCreate} />
                        </>
                    ) : (
                        <>
                            {contacts.length < 4 && (

                                <div className="cursor-pointer" onClick={toggleIsCreate}>
                                    <div className="leading-8 mb-6 md:mb-0 border border-dashed border-blue-600 h-[30vh] flex items-center gap-2 justify-center">
                                        <div className='p-8 w-4/5 text-center'>
                                            <CiCirclePlus className='text-blue-600 text-2xl w-full ' />
                                            Add new Contact Address
                                        </div>
                                    </div>
                                </div >
                            )}

                        </>
                    )
                    }
                </div>
            </div >

        </AuthenticatedLayout >
    );
}
