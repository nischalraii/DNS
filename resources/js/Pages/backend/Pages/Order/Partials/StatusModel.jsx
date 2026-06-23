import { useRef, useEffect, useState } from "react";
import {  SlClose } from "react-icons/sl";
import { motion } from "framer-motion";
import { ProgressBar, Step } from "react-step-progress-bar";
import "react-step-progress-bar/styles.css";
import toast from "react-hot-toast";
import { CiCircleCheck, CiDeliveryTruck, CiUndo } from "react-icons/ci";
import { BsHourglass } from "react-icons/bs";


const StatusModel = ({ isOpen, toggleEditAddress, changeStatus, order_statuses, order_status }) => {
    
    const modalRef = useRef(null);
    const [currentStatus, setCurrentStatus] = useState(order_status - 1); // State to track current progress (0, 1, 2)
    const statusTitles = order_statuses;
    const [selectedStatus, setSelectedStatus] = useState(order_statuses.find((item) => item.id === order_status)); // State to store the selected status text

    const handleClickOutside = (event) => {
        if (modalRef.current && !modalRef.current.contains(event.target)) {
            toggleEditAddress();
        }
    };

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    const handleStatusClick = (step) => {

        if (step < order_status - 1) {
            toast.error('Order Status cannot be reverted once saved.');
            return;
        }
        setCurrentStatus(step); // Update the current status when an icon is clicked
        setSelectedStatus(statusTitles[step]); // Set the selected status based on the current step
    };

    const handleSave = (e) => {
        // Log the selected status only

        changeStatus(selectedStatus.id);
        // Optionally, close the modal after saving
        toggleEditAddress();
    };



    if (!isOpen) return null;

    return (
        <>
            <div className="fixed inset-0 flex items-center justify-center z-[105222] bg-black bg-opacity-50 px-4 md:px-0">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white text-black p-8 rounded-lg mt-4 shadow-lg lg:w-[45%] md:w-[70%] max-w-screen-md relative"
                    ref={modalRef}
                >
                    <h2 className="text-2xl font-semibold mb-12">Order Status</h2>
                    <div className="mx-12 py-8">

                        {/* Progress Bar */}
                        <ProgressBar
                            percent={(currentStatus / 3) * 100} // Divide by the total steps (4)
                            filledBackground="#A7D1A7"
                        >
                            {/* Step 1 */}
                            <Step>
                                {({ accomplished }) => (
                                    <div
                                        className="flex flex-col items-center cursor-pointer mt-4"
                                        onClick={() => handleStatusClick(0)}
                                    >
                                        <BsHourglass
                                            size={50}
                                            className={`rounded-full p-[0.65rem] text-4xl transition-colors ${currentStatus >= 0
                                                ? "bg-[#A7D1A7] text-[#4ea24e]"
                                                : "bg-gray-200 text-gray-400"
                                                }`}
                                        />
                                        <h2 className="mt-2">{statusTitles[0].display_name}</h2> {/* Using dynamic title */}
                                    </div>
                                )}
                            </Step>

                            {/* Step 2 */}
                            <Step>
                                {({ accomplished }) => (
                                    <div
                                        className="flex flex-col items-center cursor-pointer mt-4"
                                        onClick={() => handleStatusClick(1)}
                                    >
                                        <CiDeliveryTruck
                                            size={50}
                                            className={`rounded-full p-2 text-4xl transition-colors ${currentStatus >= 1
                                                ? "bg-[#A7D1A7] text-[#4ea24e]"
                                                : "bg-gray-200 text-gray-400"
                                                }`}
                                        />
                                        <h2 className="mt-2">{statusTitles[1].display_name}</h2> {/* Using dynamic title */}
                                    </div>
                                )}
                            </Step>

                            {/* Step 3 */}
                            <Step>
                                {({ accomplished }) => (
                                    <div
                                        className="flex flex-col items-center cursor-pointer mt-4"
                                        onClick={() => handleStatusClick(2)}
                                    >
                                        <CiCircleCheck
                                            size={50}
                                            className={`rounded-full p-[0.55rem] transition-colors ${currentStatus >= 2
                                                ? "bg-[#A7D1A7] text-[#4ea24e]"
                                                : "bg-gray-200 text-gray-400"
                                                }`}
                                        />
                                        <h2 className="mt-2">{statusTitles[2].display_name}</h2> {/* Using dynamic title */}
                                    </div>
                                )}
                            </Step>

                            {/* Step 4 */}
                            <Step>
                                {({ accomplished }) => (
                                    <div
                                        className="flex flex-col items-center cursor-pointer mt-4"
                                        onClick={() => handleStatusClick(3)}
                                    >
                                        <CiUndo
                                            size={50}
                                            className={`rounded-full p-[0.55rem] transition-colors ${currentStatus >= 3
                                                ? "bg-[#A7D1A7] text-[#4ea24e]"
                                                : "bg-gray-200 text-gray-400"
                                                }`}
                                        />
                                        <h2 className="mt-2">{statusTitles[3].display_name}</h2> {/* Using dynamic title */}
                                    </div>
                                )}
                            </Step>

                            {/* Step 5 */}
                            {/* <Step>
                                {({ accomplished }) => (
                                    <div
                                        className="flex flex-col items-center cursor-pointer mt-4"
                                        onClick={() => handleStatusClick(4)}
                                    >
                                        <SlBan
                                            size={50}
                                            className={`rounded-full p-[0.75rem] transition-colors ${currentStatus >= 4
                                                ? "bg-[#A7D1A7] text-[#4ea24e]"
                                                : "bg-gray-200 text-gray-400"
                                                }`}
                                        />
                                        <h2 className="mt-2">{statusTitles[4].display_name}</h2> 
                                    </div>
                                )}
                            </Step> */}
                        </ProgressBar>
                    </div>
                    {order_status - 1 !== currentStatus ? (
                        <div className="w-[100%] mx-auto mt-8 text-center">
                            <button
                                onClick={(e) => handleSave(e)}
                                className="p-1 px-5 bg-[#0D4C90] border border-[#0D4C90] text-white rounded-md"
                            >
                                Save
                            </button>
                        </div>

                    ) : (
                        <div className="w-[100%] mx-auto mt-8 text-center">
                            <div
                                // onClick={(e) => handleSave(e)}
                                className="p-1 px-5 bg-white text-white rounded-md border border-white cursor-default"
                            >
                                Save
                            </div>
                        </div>
                    )}

                    <button
                        onClick={toggleEditAddress}
                        className="absolute -top-4 -right-3 text-3xl bg-white rounded-full"
                    >
                        <SlClose />
                    </button>
                </motion.div>
            </div>
        </>
    );
};

export default StatusModel;
