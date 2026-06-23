import { handleError } from "@/Components/HandleToast";
import { router, useForm } from "@inertiajs/react";
import { useState } from "react";
import { BsCheckCircle, BsSave, BsX, BsXCircle } from "react-icons/bs";
import { CiCirclePlus } from "react-icons/ci";
import { FaDollarSign, FaPercent } from "react-icons/fa";
import { FiEdit2 } from "react-icons/fi";
import { HiOutlineTicket } from "react-icons/hi";

const BackVoucherCreateComp = () => {
    const [isCreate, setIsCreate] = useState(false);

    const {data,setData,reset} = useForm({
        code:'',
        type:'percent',
        number:'',
        status:1,
    })

    const toggleCreate = () => {
        setIsCreate(!isCreate);
    }

    const handleSave = () => {
        
        router.post(route('vouchers.store'),data,{
            onSuccess:()=>{
                toggleCreate();
            },
            onError:(error)=>{
                handleError(error);
            }
        })
        
    };

    return (
        <>
            {isCreate ? (
                <>
                    <div className={`bg-white rounded-lg shadow-md p-6 `}>
                        <div className="flex items-center justify-between mb-4 ">
                            <HiOutlineTicket className={`w-6 h-6 text-indigo-600' text-gray-400`} />
                            <div className="flex items-center gap-2 w-1/2 justify-end">
                                <select
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value)}
                                    className="px-3 py-1 w-full text-xs font-semibold rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                >
                                    <option value="percent">PERCENT</option>
                                    <option value="amount">AMOUNT</option>
                                </select>
                            </div>
                        </div>

                        <input
                            type="text"
                            value={data.code}
                            placeholder="Enter Code"
                            onChange={(e) => setData('code',e.target.value.toUpperCase() )}
                            className="w-full text-lg font-bold text-gray-800 mb-2 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />

                        <div className="flex items-center space-x-1 text-gray-700">
                            {data.type === 'percent' ? (
                                <>
                                    <FaPercent className="w-5 h-5" />
                                    <input
                                        type="number"
                                        value={data.number}
                                        max={100}
                                        min={0}
                                        onChange={(e) => setData('number', parseInt(e.target.value))}
                                        className="w-20 text-2xl font-bold px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                </>
                            ) : (
                                <>

                                    <span className="text-2xl font-bold">Rs{" "}</span>
                                    <input
                                        type="number"
                                        value={data.number}
                                        min={0}
                                        onChange={(e) => setData('number', parseInt(e.target.value) )}
                                        className="w-20 text-2xl font-bold px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                </>

                            )}
                        </div>

                        <div className="mt-3 flex items-center justify-end">
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={handleSave}
                                    className="p-1 hover:bg-green-100 rounded-full transition-colors"
                                    title="Save changes"
                                >
                                    <BsSave className="w-5 h-5 text-green-600" />
                                </button>
                                <button
                                    onClick={toggleCreate}
                                    className="p-1 hover:bg-red-100 rounded-full transition-colors"
                                    title="Cancel editing"
                                >
                                    <BsX className="w-5 h-5 text-red-600" />
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className={`border border-dashed border-indigo-500 rounded-lg p-12 flex items-center justify-center text-xl font-semibold hover:scale-105 cursor-pointer`} onClick={toggleCreate}>
                        <div className="flex-col justify-center text-center">
                            <CiCirclePlus className="w-full text-center text-4xl text-indigo-500"/>
                            Add New Voucher
                        </div>
                    </div>
                </>
            )}
        </>
    );
}

export default BackVoucherCreateComp;