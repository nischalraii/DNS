import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { useForm, Link, router } from '@inertiajs/react';
import Footer from '@/Layouts/backend/Footer';
import ImageUploader from '@/Components/ImageUploader'; // Import the ImageUploader
import { handleError } from '@/Components/HandleToast';

export default function Create({ categories }) {
    const { data, setData, post, errors } = useForm({
        name: '',
        image: null, // Store the image as a file, not just URL
        category_key : '',
    });

    const handleImageSelect = (file) => {
        setData('image', file); // Store the selected file in the form data
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Create a FormData object for file upload
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('category_key', data.category_key); 
        if (data.image) {
            formData.append('image', data.image); // Append the image file
        }


        router.post('/admin/sub_categories', formData, {
            onError:(error)=>{
                handleError(error);
            }
        });
    };

    return (
        <AuthenticatedLayout>
            <div className="container mt-4 ">
                <div className="d-md-flex align-items-center justify-content-between mb-4">
                    <div className='card-body'>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href={route('admin.dashboard')}>Home</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('admin.components')}>Component</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('categories.index')}>Sub-Category</Link></li>
                            <li className="breadcrumb-item active">Create</li>
                        </ol>
                        <h4 className="main-title mb-0">Create Sub-Category</h4>
                    </div>

                </div>
                {/* <h4 className="main-title mb-4">Create New Category</h4> */}


                <form onSubmit={handleSubmit} encType="multipart/form-data" className="w-full 2xl:w-1/2 card card-body card-settings bg-white">

                    <div className='m-4'>
                        <h4 className="main-title mb-0">New Sub-Category</h4>
                        <p className="text-secondary mt-1">Use the form below to create a new sub-category for your products. </p>

                        <div className='mt-4'>

                            <div className="form-group mb-3">
                                <label htmlFor="name" className='mb-2'>Sub-Category Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="name"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                />
                            </div>

                            <div className="form-group mb-3">
                                <label htmlFor="name" className='mb-2'>Category</label>
                                <select name="category" id="category" className='form-control' onChange={e=>setData('category_key',e.target.value)}>
                                    <option value="">Select Category</option>
                                    {categories.map(category => (
                                        <option key={category.key} value={category.key}>{category.name}</option>
                                    ))}
                                </select>
                            </div>

                            {/* ImageUploader Component */}
                            <ImageUploader onImageSelect={handleImageSelect} />

                            <button type="submit" className="btn btn-primary mt-3">Create Sub-Category</button>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout >
    );
}
