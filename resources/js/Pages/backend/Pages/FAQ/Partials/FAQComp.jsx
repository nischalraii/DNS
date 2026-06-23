import { handleError } from "@/Components/HandleToast";
import { router } from "@inertiajs/react";
import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";



const FaqComp = ({ data, can }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [question, setQuestion] = useState(data.question);
    const [answer, setAnswer] = useState(data.answer);

    function handleOpen() {
        if (isOpen) {
            setIsEdit(false)
            setQuestion(data.question);
            setAnswer(data.answer);
        }
        setIsOpen(!isOpen);
    }
    function handleEdit(e) {
        e.stopPropagation();
        setIsEdit(!isEdit);
        if (!isEdit) {
            setQuestion(data.question);
            setAnswer(data.answer);
            setIsOpen(false);
        }
    }

    function handleUpdate() {
        router.post(route('faqs.update', data.id), {
            _method: "PUT",
            question: question,
            answer: answer
        }, {
            preserveScroll: true,
            onSuccess: () => {
                setIsEdit(false);
                setIsOpen(false);
            },
            onError: (error) => {
                handleError(error);
            }
        })
    }

    return (
        <div className="border-b-2">
            <div className="flex justify-between mt-3 pb-3 text-base  text-gray-600 cursor-pointer" onClick={handleOpen}>
                <div className="">
                    {data.question}
                </div>
                <div className="me-[0.85rem] flex items-center text-sm gap-3" >
                    {!isEdit ? (
                        <>
                            {can.edit && (

                                <div className="text-blue-500 " onClick={e => handleEdit(e)}>
                                    Edit
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            <div className="text-blue-500 border-b border-blue-600" onClick={handleUpdate}>
                                Save
                            </div>
                            <div className="text-red-500 border-b border-red-600" onClick={e => handleEdit(e)}>
                                Cancel
                            </div>
                        </>
                    )}
                    <IoIosArrowDown className={`text-xl duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </div>
            </div>
            {isOpen && (
                <div className="mb-3">
                    {data.answer}
                </div>
            )}
            {isEdit && (
                <>
                    <div className="px-4">
                        <div className="mb-3 border-b border-gray-400">
                            {/* <label htmlFor="">FAQ Question</label> */}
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
                        {/* <label htmlFor="" className="">FAQ Answer</label> */}

                            <textarea
                                id="faq-answer"
                                type="text"
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder="Enter FAQ answer"
                                className="w-full p-2 mt-1 border-none rounded-md text-gray-600 focus:outline-none focus:ring-0 text-sm"
                            />
                        </div>

                    </div>
                </>
            )}
        </div>
    );
}

export default FaqComp;
