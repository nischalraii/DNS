import React, { useState, useRef, useEffect } from 'react';
import { Link, router, useForm } from '@inertiajs/react';
import Swal from 'sweetalert2';
import { CiCircleCheck, CiEdit } from 'react-icons/ci';
import { motion } from "framer-motion";
import { SlClose } from 'react-icons/sl';
import { handleError } from '@/Components/HandleToast';

const SubCategoryTable = ({ users, can }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedKey, setSelectedKey] = useState(null);

    const togglePassword = () => {
        setIsOpen(!isOpen);
    };

    const handleSubmit = (key, newStatus) => {
        Swal.fire({
            title: "Are you sure?",
            text: "Are you sure you want to change the password for this user?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, change it!",
            cancelButtonText: "Cancel",
        }).then((result) => {
            if (result.isConfirmed) {
                
                router.put(
                    route("users.updateStatus", key),
                    { newStatus },
                    {
                        onSuccess: () => {
                            setTimeout(() => {
                                window.location.reload();
                            }, 500);
                        },
                        onError: handleError,
                    }
                );
            }
        })
    };


    return (
        <div className="table-responsive">
            <table className="table table-bordered table-custom-bg">
                <thead>
                    <tr>
                        <th scope="col" style={{ width: '5%' }} className="bg-table-head">SN</th>
                        <th scope="col" style={{ width: '20%' }} className="bg-table-head">User Name</th>
                        <th scope="col" style={{ width: '' }} className="bg-table-head">Email</th>
                        <th scope="col" style={{ width: '' }} className="bg-table-head">Role</th>
                        <th scope="col" style={{ width: '' }} className="bg-table-head">Status</th>
                        <th scope="col" style={{ width: '' }} className="bg-table-head">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((user, index) => (
                        <tr key={user.key}>
                            <th scope="row">{index + 1}</th>
                            <td>{user.full_name ?? user.name}</td>
                            <td>{user.email}</td>
                            <td>
                                {user.roles && user.roles.length > 0 ? (
                                    user.roles.map((role, index) => (
                                        <div key={index} className="badge bg-primary me-2">
                                            {role.name}
                                        </div>
                                    ))
                                ) : (
                                    <span>No roles assigned</span>
                                )}
                            </td>
                            <td>
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    id={`flexSwitchCheck${user.key}`} // Unique ID for each switch
                                    checked={user.status === 1}
                                    onChange={() => handleSubmit(user.key, user.status === 0)}
                                    aria-checked={user.status === 1}
                                />
                            </td>
                            <td>
                                {(can.edit_user || can.delete_user) ? (
                                    <>
                                        {can.edit_user && (
                                            <>
                                                <button
                                                    className="fs-6 me-2 btn btn-outline-secondary"
                                                    onClick={() => {
                                                        setSelectedKey(user.key);
                                                        togglePassword();
                                                    }}
                                                >
                                                    Change Password
                                                </button>
                                                <Link
                                                    href={`/admin/users/${user.key}/edit`}
                                                    className="fs-6 btn btn-outline-primary"
                                                >
                                                    Edit
                                                </Link>
                                            </>
                                        )}
                                        {can.delete_user && (
                                            <span
                                                onClick={() => handleDelete(user.key)}
                                                className="ms-2 btn btn-outline-danger"
                                                style={{ cursor: 'pointer' }}
                                            >
                                                Delete
                                            </span>
                                        )}
                                    </>
                                ) : (
                                    <span>No Actions Available</span>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {isOpen && (
                <ChangePasswordModal
                    isOpen={isOpen}
                    togglePassword={togglePassword}
                    selectedKey={selectedKey}
                />
            )}
        </div>
    );
};

const ChangePasswordModal = ({ isOpen, togglePassword, selectedKey }) => {
    const modalRef = useRef(null);
    const { data, setData, reset } = useForm({ password: '', password_confirmation: '' });

    const handleClickOutside = (event) => {
        if (modalRef.current && !modalRef.current.contains(event.target)) {
            togglePassword();
        }
    };

    const handleSave = () => {
        if (!selectedKey) {
            Swal.fire({
                icon: "error",
                title: "No user selected",
                text: "Please select a user to reset the password.",
            });
            return;
        }

        togglePassword();

        Swal.fire({
            title: "Are you sure?",
            text: "Are you sure you want to change the password for this user?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, change it!",
            cancelButtonText: "Cancel",
        }).then((result) => {
            if (result.isConfirmed) {
                router.put(
                    route("users.passwordReset", selectedKey),
                    data,
                    {
                        onStart: () => {
                            Swal.fire({
                                title: "Processing...",
                                text: "Updating the user's password.",
                                allowOutsideClick: false,
                                showConfirmButton: false,
                                willOpen: () => Swal.showLoading(),
                            });
                        },
                        onSuccess: () => {
                            Swal.fire({
                                icon: "success",
                                title: "Password Reset Successful",
                                text: "The user's password has been updated.",
                            });
                            reset();
                            togglePassword();
                        },
                        onError: (error) => {
                            handleError(error);
                        },
                        onFinish: () => {
                            Swal.close();
                        },
                    }
                );
            }
        })
    };

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50 z-[120000]">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white text-black p-8 rounded-lg shadow-lg relative"
                ref={modalRef}
                role="dialog"
                aria-modal="true"
            >
                <form>
                    <div className="my-3">
                        <label className="text-sm font-semibold">Password</label>
                        <input
                            type="password"
                            className="border border-gray-300 p-2 mt-2 w-full rounded-sm"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                        />
                    </div>
                    <div className="my-3">
                        <label className="text-sm font-semibold">Confirm Password</label>
                        <input
                            type="password"
                            className="border border-gray-300 p-2 mt-2 w-full rounded-sm"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                        />
                    </div>
                    <div className="flex gap-4 mt-4">
                        <button
                            type="button"
                            className="bg-blue-500 text-white px-4 py-2 rounded w-full"
                            onClick={handleSave}
                        >
                            Save
                        </button>
                        <button
                            type="button"
                            className="border border-gray-300 px-4 py-2 rounded w-full"
                            onClick={togglePassword}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
                <button
                    onClick={togglePassword}
                    className="absolute top-2 right-2 text-gray-500 text-xl"
                >
                    <SlClose />
                </button>
            </motion.div>
        </div>
    );
};


const handleDelete = (key) => {
    Swal.fire({
        title: "Are you sure?",
        text: "Are you sure you want to delete this user?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Confirm!",
    }).then((result) => {
        if (result.isConfirmed) {
            router.delete(`/admin/users/${key}`, {
                onSuccess: () => {
                    setTimeout(() => {
                        window.location.reload();
                    }, 500);
                },
                onError: handleError,
            });
        }
    });
};

export default SubCategoryTable;
