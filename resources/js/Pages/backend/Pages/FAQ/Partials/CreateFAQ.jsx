import { handleError } from "@/Components/HandleToast";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

const CreateFAQ = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");

    const handleOpen = () => setIsOpen(!isOpen);

    const handleSubmit = () => {

        router.post(route('faqs.store'), {
            question: question,
            answer: answer
        }, {
            preserveScroll: true,
            onSuccess: () => {
                handleOpen()
                setQuestion("");
                setAnswer("");
            },
            onError: (error) => {
                handleError(error);
            }
        })
    };

    return (
        <div>
            {/* Header Section */}
            <div
                className="flex justify-between mt-3 text-base text-blue-500 cursor-pointer"
                onClick={handleOpen}
                role="button"
                aria-expanded={isOpen}
            >
                <div>
                    <i className="ri-add-circle-line fs-18 me-2 inline-flex items-center lh-1"></i>
                    Create New FAQ
                </div>
                <div className="me-[0.85rem]">
                    <IoIosArrowDown className={`text-xl duration-200 text-gray-600 ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </div>

            {/* Collapsible Answer */}
            {isOpen && (
                <>
                    <div className="py-4">
                        <div className="mb-3 border-b border-gray-400">
                            <input
                                id="faq-question"
                                type="text"
                                value={question}
                                onChange={(e) => setQuestion(e.target.value)}
                                placeholder="Enter FAQ question"
                                className="w-full p-2 mt-1 border-none border-gray-300 rounded-md text-sm text-gray-600 focus:outline-none focus:ring-0"
                            />
                        </div>
                        <div className="mb-3 border-b border-gray-400">

                            <textarea
                                id="faq-answer"
                                type="text"
                                rows={1}
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder="Enter FAQ answer"
                                className="w-full p-2 mt-1 border-none rounded-md text-gray-600 focus:outline-none focus:ring-0 text-sm"
                            />
                        </div>

                    </div>
                    <div className="flex justify-end">
                        <button
                            onClick={handleSubmit}
                            className="px-6 py-2 text-white text-sm bg-blue-500 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 flex"
                        >
                            Submit
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default CreateFAQ;

