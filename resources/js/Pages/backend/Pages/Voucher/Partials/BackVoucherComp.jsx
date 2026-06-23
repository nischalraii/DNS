import { handleError } from "@/Components/HandleToast";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { BsCheckCircle, BsSave, BsX, BsXCircle } from "react-icons/bs";
import { FaDollarSign, FaPercent } from "react-icons/fa";
import { FiEdit2 } from "react-icons/fi";
import { HiOutlineTicket } from "react-icons/hi";
import { RiDeleteBin7Line } from "react-icons/ri";
import Swal from "sweetalert2";

const BackVoucherComp = ({ voucher, onSave }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editedVoucher, setEditedVoucher] = useState(voucher);

    const handleSave = () => {

        router.put(route('vouchers.update', voucher.key), editedVoucher, {
            preserveScroll: true,
            onSuccess: () => {
                setIsEditing(false)
            },
            onError: (error) => {
                handleError(error)
            }
        })
    };

    const handleCancel = () => {
        setEditedVoucher(voucher);
        setIsEditing(false);
    };



    const handleStatusChange = async (voucherKey, newStatus) => {

        Swal.fire({
            title: "Are you sure?",
            text: "Are you sure you want to change the status?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm!"
        }).then((result) => {
            if (result.isConfirmed) {

                router.post(route('vouchers.updateStatus', voucherKey), {
                    _method: 'put',
                    status: newStatus ? 1 : 0,
                }, {
                    preserveScroll: true,
                    preserveState: true,
                    onError: (error) => {
                        handleError(error);
                    }
                });

            }
        });
    };

    const handleDelete = () => {
        Swal.fire({
            title: "Are you sure?",
            text: "Are you sure you want to delete this voucher?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Confirm!"
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('vouchers.destroy', voucher.key), {}, {
                    preserveScroll: true,
                    preserveState: true,
                    onError: (error) => {
                        handleError(error);
                    }
                });

            }
        });
    }

    return (
        <div className={`bg-white rounded-lg shadow-md p-6 transition-all ${voucher.status ? 'hover:shadow-lg hover:scale-105' : 'opacity-75'
            }`}>
            <div className="flex items-center justify-between mb-4">
                <HiOutlineTicket className={`w-6 h-6 ${voucher.status ? 'text-indigo-600' : 'text-gray-400'}`} />
                <div className="flex items-center gap-2 w-1/2 justify-end">
                    {isEditing ? (
                        <select
                            value={editedVoucher.type}
                            onChange={(e) => setEditedVoucher({ ...editedVoucher, type: e.target.value })}
                            className="px-3 py-1 w-full text-xs font-semibold rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                            <option value="percent">PERCENT</option>
                            <option value="amount">AMOUNT</option>
                        </select>
                    ) : (
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${voucher.status ? 'bg-indigo-100 text-indigo-800' : 'bg-gray-100 text-gray-600'
                            }`}>
                            {voucher.type.toUpperCase()}
                        </span>
                    )}
                    {!isEditing && (
                        <>
                            <button
                                onClick={() => setIsEditing(true)}
                                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                                title="Edit voucher"
                            >
                                <FiEdit2 className="w-4 h-4 text-indigo-500" />
                            </button>
                            <button
                                onClick={handleDelete}
                                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                                title="Edit voucher"
                            >
                                <RiDeleteBin7Line className="w-4 h-4 text-red-500" />
                            </button>
                        </>

                    )}
                </div>
            </div>

            {isEditing ? (
                <input
                    type="text"
                    value={editedVoucher.code}
                    onChange={(e) => setEditedVoucher({ ...editedVoucher, code: e.target.value })}
                    className="w-full text-lg font-bold text-gray-800 mb-2 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
            ) : (
                <h3 className="text-lg font-bold text-gray-800 mb-2">{voucher.code}</h3>
            )}

            <div className="flex items-center space-x-1 text-gray-700">
                {editedVoucher.type === 'percent' ? (
                    <>
                        {isEditing ? (
                            <>
                                <FaPercent className="w-5 h-5" />
                                <input
                                    type="number"
                                    value={editedVoucher.number}
                                    onChange={(e) => setEditedVoucher({ ...editedVoucher, number: parseInt(e.target.value) })}
                                    className="w-20 text-2xl font-bold px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                            </>
                        ) : (
                            <span className="text-2xl font-bold">{voucher.number}% OFF</span>
                        )}
                    </>
                ) : (
                    <>
                        {isEditing ? (
                            <>
                                <FaDollarSign className="w-5 h-5" />
                                <input
                                    type="number"
                                    value={editedVoucher.number}
                                    onChange={(e) => setEditedVoucher({ ...editedVoucher, number: parseInt(e.target.value) })}
                                    className="w-20 text-2xl font-bold px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                            </>
                        ) : (
                            <span className="text-2xl font-bold">Rs {voucher.number} OFF</span>
                        )}
                    </>
                )}
            </div>

            <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <button
                        onClick={() => handleStatusChange(voucher.key, !voucher.status)}
                        className="flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-100"
                    >
                        {voucher.status ? (
                            <>
                                <BsCheckCircle className="w-5 h-5 text-green-500" />
                                <span className="text-sm font-medium text-green-600">Active</span>
                            </>
                        ) : (
                            <>
                                <BsXCircle className="w-5 h-5 text-red-500" />
                                <span className="text-sm font-medium text-red-600">Inactive</span>
                            </>
                        )}
                    </button>
                </div>

                {isEditing && (
                    <div className="flex items-center gap-2">
                        <button
                            onClick={handleSave}
                            className="p-1 hover:bg-green-100 rounded-full transition-colors"
                            title="Save changes"
                        >
                            <BsSave className="w-5 h-5 text-green-600" />
                        </button>
                        <button
                            onClick={handleCancel}
                            className="p-1 hover:bg-red-100 rounded-full transition-colors"
                            title="Cancel editing"
                        >
                            <BsX className="w-5 h-5 text-red-600" />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default BackVoucherComp;