import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Link, router, useForm } from '@inertiajs/react';
import ImageUploader from '@/Components/ImageUploader'; // Import the ImageUploader
import { useEffect } from 'react';
import { handleError } from '@/Components/HandleToast';

export default function Create() {
    const { data, setData, post, errors } = useForm({
        title: '',
        subtitle: '',
        description: '',
        link: '',
        image: null, // Store the image as a file
        text_align: 'left',
        status: 'false'
    });

    const handleImageSelect = (file) => {
        setData('image', file); // Store the selected file in the form data
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        

        // Create a FormData object for file upload
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('subtitle', data.subtitle);
        formData.append('description', data.description);
        formData.append('link', data.link);

        if (data.image) {
            formData.append('image', data.image);

        }
        formData.append('text_align', data.text_align);
        formData.append('status', data.status==='true'?1:0);

        router.post(route('sliders.store'), formData, {
            onError: (error) => {
                handleError(error);
            }
        })
    };

    useEffect(() => {
        setData('bg_color_hex', "#161616")
    }, []);

    useEffect(()=>{
        console.log(data.status);
        
    },[data.status])
    

    return (
        <AuthenticatedLayout>
            <div className="container mt-4">
                <div className="d-md-flex align-items-center justify-content-between mb-4">
                    <div className='card-body'>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href="#">CMS</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('sliders.index')}>Slider</Link></li>
                            <li className="breadcrumb-item active">Create</li>
                        </ol>
                        <h4 className="main-title mb-0">Create Slider</h4>
                    </div>

                </div>
                <form onSubmit={handleSubmit} encType="multipart/form-data" className="w-50  shadow card card-body card-settings bg-white">
                    <div className='m-4'>
                        <h4 className="main-title mb-0">New Slider</h4>
                        <p className="text-secondary mt-1">Use the form below to create a new slider for your CMS. </p>

                        <div className='mt-4'>

                            <div className="form-group mb-3">
                                <label htmlFor="title">Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="title"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                />
                                {errors.title && <div className="text-danger">{errors.title}</div>}
                            </div>

                            <div className="form-group mb-3">
                                <label htmlFor="subtitle">Subtitle</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="subtitle"
                                    value={data.subtitle}
                                    onChange={e => setData('subtitle', e.target.value)}
                                />
                                {errors.subtitle && <div className="text-danger">{errors.subtitle}</div>}
                            </div>

                            <div className="form-group mb-3">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    className="form-control"
                                    id="description"
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                />
                                {errors.description && <div className="text-danger">{errors.description}</div>}
                            </div>

                            <div className="form-group mb-3">
                                <label htmlFor="link">Link</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="link"
                                    value={data.link}
                                    onChange={e => setData('link', e.target.value)}
                                />
                                {errors.link && <div className="text-danger">{errors.link}</div>}
                            </div>

                            {/* ImageUploader Component */}
                            <ImageUploader onImageSelect={handleImageSelect} />

                            {errors.image && <div className="text-danger">{errors.image}</div>}

                            <div className="form-group mb-3">
                                <label htmlFor="text_align">Text Align</label>
                                <select
                                    className="form-control"
                                    id="text_align"
                                    value={data.text_align}
                                    onChange={e => setData('text_align', e.target.value)}
                                >
                                    <option value='left'>Left</option>
                                    <option value="right">Right</option>
                                </select>
                                {errors.text_align && <div className="text-danger">{errors.text_align}</div>}
                            </div>

                            <div className="form-group mb-3">
                                <label htmlFor="status">Status</label>
                                <select
                                    className="form-control"
                                    id="status"
                                    value={data.status}
                                    onChange={e => setData('status', e.target.value)}
                                >
                                    <option value={true}>Active</option>
                                    <option value={false}>Inactive</option>
                                </select>
                                {errors.status && <div className="text-danger">{errors.status}</div>}
                            </div>

                            <button type="submit" className="btn btn-primary">Create Slider</button>
                        </div>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
