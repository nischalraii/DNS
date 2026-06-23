import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { router, useForm, usePage } from '@inertiajs/react';
import ImageUploader from '@/Components/ImageUploader'; // Import the ImageUploader
import { handleError } from '@/Components/HandleToast';

export default function Edit({slider}) {
    

    const { data, setData, put, errors } = useForm({
        title: slider.title ,
        subtitle: slider.subtitle,
        description: slider.description ,
        bg_color_hex: slider.bg_color_hex,
        button_text: slider.button_text,
        link: slider.link,
        image: null, // Store the image as a file if updated
        text_align: slider.text_align,
        status: slider.status 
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
            formData.append('image', data.image); // Append the image file only if a new one is selected
        }
        formData.append('text_align', data.text_align);
        formData.append('status', data.status);

        router.post(`/admin/sliders/${slider.id}`, {
            _method: 'put',
            subtitle: data.subtitle,
            title: data.title,
            description: data.description,
            link: data.link,
            image: data.image,
            text_align:data.text_align,
            status: data.status
          },{
            onError:(error)=>{
                handleError(error);
            }
          })
    };

    return (
        <AuthenticatedLayout>
            <div className="container mt-4">
                <h4 className="main-title mb-4">Edit Slider</h4>

                <form onSubmit={handleSubmit} encType="multipart/form-data" className="w-50">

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
                    <ImageUploader onImageSelect={handleImageSelect} initialImage={slider.image} />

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
                            <option value='right'>Right</option>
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

                    <button type="submit" className="btn btn-primary">Update Slider</button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
