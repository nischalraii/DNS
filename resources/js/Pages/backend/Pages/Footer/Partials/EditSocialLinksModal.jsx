
import { handleError } from "@/Components/HandleToast";
import Modal from "@/Pages/backend/Components/Modal";
import { router, useForm } from "@inertiajs/react";
import { FaInstagram } from "react-icons/fa";
import { TiSocialFacebook, TiSocialTwitter } from "react-icons/ti";

const EditSocialLinksModal = ({ isOpen, toggleEdit,social_links }) => {
    
    const { data, setData, errors, reset } = useForm({
        facebook: social_links?.facebook||'',
        instagram:  social_links?.instagram||'',
        twitter:  social_links?.twitter||'',
        type: 'social_links',
    })

    const handleSubmit = () => {
        // Submit the form data to the server
        router.put(route('footers.update'), data, {
            onSuccess: () => {
                toggleEdit(false);
            },
            onError: (error) => {
                handleError(error);
            },

        })
    }

    return (
        <Modal isOpen={isOpen} toggleEdit={toggleEdit}>
            <label className="text-2xl font-semibold">Social Links</label>

            <ul className=' mt-2 '>
                <li className="flex my-4 gap-3">
                    <div className="w-20%">
                        <TiSocialFacebook className='text-5xl rounded-full border border-gray-600 p-1' />
                    </div>
                    <input type="text" placeholder="Facebook Link" className="w-full p-2 borderborder-gray-600 rounded-lg"
                        value={data.facebook} onChange={(e) => setData('facebook', e.target.value)} />
                </li>
                <li className="flex my-4 gap-3">
                    <div className="w-20%">
                        <FaInstagram className=' text-5xl rounded-full border border-gray-600 p-2' />
                    </div>
                    <input type="text" placeholder="Instagram Link" className="w-full p-2 border border-gray-600 rounded-lg"
                        value={data.instagram} onChange={(e) => setData('instagram', e.target.value)} />
                </li>
                <li className="flex my-4 gap-3">
                    <div className="w-20%">
                        <TiSocialTwitter className='text-5xl rounded-full border border-gray-600 p-1' />
                    </div>
                    <input type="text" placeholder="Twitter  Link" className="w-full p-2 border  border-gray-600 rounded-lg"
                        value={data.twitter} onChange={(e) => setData('twitter', e.target.value)} />
                </li>
            </ul>

            <div className=" flex gap-3 justify-end">
                <button className="border border-blue-500 hover:bg-blue-500 text-blue-700 hover:text-white font-semibold py-2 px-4 rounded" onClick={handleSubmit}>Save</button>
                <button className="border border-red-500 hover:bg-red-500 text-red-700 hover:text-white font-semibold py-2 px-4 rounded" onClick={toggleEdit}>Close</button>
            </div>

        </Modal >
    );
};

export default EditSocialLinksModal;
