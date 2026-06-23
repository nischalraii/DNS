import { handleError } from "@/Components/HandleToast";
import Modal from "@/Pages/backend/Components/Modal";
import { router, useForm } from "@inertiajs/react";
import React from "react";
import toast from "react-hot-toast";
import { RiDeleteBin7Line } from "react-icons/ri";

const EditFirstModal = ({ isOpen, toggleEdit, first }) => {
    const { data, setData, errors, reset } = useForm({
        title: first?.title || '',
        children: first?.children?.map((child) => ({
            title: child?.title || '',
            link: child?.link || '',
        })) || [],
        type: 'first',
    });

    const handleChildChange = (index, field, value) => {
        const updatedChildren = [...data.children];
        updatedChildren[index][field] = value;
        setData('children', updatedChildren);
    };

    const handleAddChild = () => {
        if(data.children.length >5){
            toast.error('You can add only 6 children');
            return
        }
        setData('children', [
            ...data.children,
            { title: '', link: '' }, // Add a new empty child
        ]);
    };

    const handleRemoveChild = (index) => {
        const updatedChildren = data.children.filter((_, i) => i !== index);
        setData('children', updatedChildren);
    };

    const handleSubmit = () => {
        router.put(route('footers.update'), data, {
            onSuccess: () => {
                toggleEdit(false);
            },
            onError: (error) => {
                handleError(error);
            },
        });
    };

    return (
        <Modal isOpen={isOpen} toggleEdit={toggleEdit} title="Edit First">

            {/* Title Input */}
            <div className="mb-4 ">
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                    type="text"
                    className="w-full p-2 border border-gray-600 rounded-lg"
                    placeholder="Section Title"
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                />
                {errors.title && <p className="text-red-600 text-sm">{errors.title}</p>}
            </div>

            {/* Children Inputs */}
            <div className="mb-4">
                <div className="flex ">
                    <div className="w-2/6 text-center">Title</div>
                    <div className="w-3/6 text-center">Links</div>
                    <div className="w-1/6 text-center">Action</div>

                </div>
                {data.children.map((child, index) => (
                    <div key={index} className="my-2 border-b flex gap-4 items-center">
                        <input
                            type="text"
                            className="w-2/6 mb-2 p-2 border border-gray-600 rounded-lg text-sm"
                            placeholder={`Enter Title`}
                            value={child.title}
                            onChange={(e) => handleChildChange(index, 'title', e.target.value)}
                        />
                        <input
                            type="text"
                            className="w-3/6 mb-2 p-2 border border-gray-600 rounded-lg text-sm"
                            placeholder={`Enter Link`}
                            value={child.link}
                            onChange={(e) => handleChildChange(index, 'link', e.target.value)}
                        />
                        <div className="w-1/6 text-center">

                            <button
                                className="  text-red-500 hover:text-red-700 text-sm font-semibold"
                                onClick={() => handleRemoveChild(index)}
                            >
                                <RiDeleteBin7Line className="text-lg" />
                            </button>
                        </div>
                        {errors[`children.${index}.title`] && (
                            <p className="text-red-600 text-sm">{errors[`children.${index}.title`]}</p>
                        )}
                        {errors[`children.${index}.link`] && (
                            <p className="text-red-600 text-sm">{errors[`children.${index}.link`]}</p>
                        )}
                    </div>
                ))}
                <button
                    className=" text-blue-500 border-b w-full pb-2 hover:text-blue-700 text-sm font-semibold"
                    onClick={handleAddChild}
                >
                    + Add New Child
                </button>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-3 justify-end">
                <button
                    className="border border-blue-500 hover:bg-blue-500 text-blue-700 hover:text-white font-semibold py-1.5 px-5 rounded"
                    onClick={handleSubmit}
                >
                    Save
                </button>
                <button
                    className="border border-red-500 hover:bg-red-500 text-red-700 hover:text-white font-semibold py-1.5 px-5 rounded"
                    onClick={toggleEdit}
                >
                    Close
                </button>
            </div>
        </Modal>
    );
};

export default EditFirstModal;
