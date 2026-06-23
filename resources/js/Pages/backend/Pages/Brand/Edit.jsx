import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { useForm, router } from '@inertiajs/react';
import Footer from '@/Layouts/backend/Footer';
import ImageUploader from '@/Components/ImageUploader'; // Import the ImageUploader
import { Link } from '@inertiajs/react';
import { handleError } from '@/Components/HandleToast';

export default function Edit({ brand }) {
    const { data, setData, put, errors } = useForm({
        name: brand.name,
        image: null // Handle image separately
    });

    const handleImageSelect = (file) => {
        setData('image', file); // Store the selected file in the form data
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Create a FormData object for file upload
        const formData = new FormData();
        formData.append('_method', "PUT");
        formData.append('name', data.name);

        if (data.image) {
            formData.append('image', data.image); // Append the image file if selected
        }

        router.post(`/admin/brands/${brand.key}`,formData, {
           onError:(error)=>{
            handleError(error)
           }
        })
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
                            <li className="breadcrumb-item active">Edit Brand</li>
                        </ol>
                        <h4 className="main-title mb-0">Edit Brand</h4>
                    </div>

                </div>

                <form onSubmit={handleSubmit} encType="multipart/form-data" className="w-full 2xl:w-1/2 card card-body card-settings bg-white">

                    <div className='m-4'>
                        <h4 className="main-title mb-0">Edit Brand</h4>
                        <p className="text-secondary mt-1">User the form below to create a edit existing brand.</p>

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
                            </div>

                            {/* ImageUploader Component */}
                            <ImageUploader onImageSelect={handleImageSelect} initialImage={brand.image} />


                            <button type="submit" className="btn btn-primary mt-3">Update Brand</button>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
