import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { useForm, Link, router } from '@inertiajs/react';
import Footer from '@/Layouts/backend/Footer';
import ImageUploader from '@/Components/ImageUploader'; // Import the ImageUploader
import { handleError } from '@/Components/HandleToast';

export default function Create() {
    const { data, setData, post, errors } = useForm({
        name: '',
        image: null // Store the image as a file, not just URL
    });

    const handleImageSelect = (file) => {
        setData('image', file); // Store the selected file in the form data
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Create a FormData object for file upload
        const formData = new FormData();
        formData.append('name', data.name);
        if (data.image) {
            formData.append('image', data.image); // Append the image file
        }

        router.post('/admin/brands', formData, {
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
                            <li className="breadcrumb-item active"><Link href={route('brands.index')}>Brand</Link></li>
                            <li className="breadcrumb-item active">New Brand</li>
                        </ol>
                        <h4 className="main-title mb-0">Create Brand</h4>
                    </div>

                </div>
                {/* <h4 className="main-title mb-4">Create New Brand</h4> */}


                <form onSubmit={handleSubmit} encType="multipart/form-data" className="w-full 2xl:w-1/2 card card-body card-settings bg-white">

                    <div className='m-4'>
                        <h4 className="main-title mb-0">New Brand</h4>
                        <p className="text-secondary mt-1">Use the form below to create a new brand for your products. </p>

                        <div className='mt-4'>

                            <div className="form-group mb-3">
                                <label htmlFor="name" className='mb-2'>Brand Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="name"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                />
                                {errors.name && <div className="text-danger">{errors.name}</div>}
                            </div>

                            {/* ImageUploader Component */}
                            <ImageUploader onImageSelect={handleImageSelect} />

                            {errors.image && <div className="text-danger">{errors.image}</div>}

                            <button type="submit" className="btn btn-primary mt-3">Create Brand</button>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout >
    );
}
