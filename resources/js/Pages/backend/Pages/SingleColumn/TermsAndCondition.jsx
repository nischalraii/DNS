import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import ReactQuill, { Quill } from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import 'quill/dist/quill.snow.css';
import 'react-quill/dist/quill.bubble.css'
import { handleError } from '@/Components/HandleToast';
import { useState } from 'react';
import DOMPurify from 'dompurify';

export default function TermsAndCondition({ terms_and_condition, can }) {
    const customStyles = {
        editor: {
            height: '60vh',
            overflow: 'auto',
            padding: '10px',
            backgroundColor: '#fff',
            fontSize: '16px',
            lineHeight: '1.6',
        },
    };

    console.log(terms_and_condition.content);


    const modules = {
        toolbar: [
            [{ header: [1, 2, 3, false] }], // Header levels
            ['bold', 'italic', 'underline', 'strike'], // Text formatting
            [{ align: '' }, { align: 'center' }, { align: 'right' }, { align: 'justify' }], // Alignment
            [{ list: 'ordered' }, { list: 'bullet' }], // Lists
            ['link', 'image'], // Media
            ['clean'], // Remove formatting
        ],
    };

    const formats = [
        'header',
        'bold',
        'italic',
        'underline',
        'strike',
        'align',
        'list',
        'bullet',
        'link',
        'image',
    ];

    Quill.register(Quill.import("attributors/style/align"), true);

    const Size = Quill.import("attributors/style/size");
    Size.whitelist = ["0.75em", "1em", "1.5em", "2.5em"];
    Quill.register(Size, true);

    const [content, setContent] = useState(terms_and_condition?.content || '')

    const [isEdit, setIsEdit] = useState(false);
    const toggleIsEdit = () => {
        setIsEdit(!isEdit);
    }

    const handleSubmit = () => {
        router.put(route('terms-and-condition.update'), { content: content }, {
            preserveScroll: true,
            onSuccess: () => {
                toggleIsEdit()
            },
            onError: (error) => {
                handleError(error)
            }

        })
    }

    console.log(DOMPurify.sanitize(content), {
        ALLOWED_TAGS: ['strong', 'p', 'li', 'h2'], // Add allowed tags
        ALLOWED_ATTR: ['class'],
    });


    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active"><Link href="#">Pages</Link></li>
                        <li className="breadcrumb-item active"><Link href={route('privacy-policy.index')}>Terms and Condition</Link></li>
                    </ol>
                    <h4 className="main-title mb-0">Terms and Condition Management</h4>
                </div>
            </div>

            <div className="mt-4 bg-white shadow-md p-4 rounded-lg">

                {isEdit ? (
                    <>
                        <div style={customStyles.toolbar}>
                            {/* ReactQuill automatically adds the toolbar */}
                        </div>
                        <div style={customStyles.editor}>
                            <ReactQuill
                                theme="snow"
                                modules={modules}
                                formats={formats}
                                value={content}
                                onChange={value => setContent(value)}
                                style={{ height: '85%' }} // Ensures the editor fills the container
                            />
                        </div>
                        <div className='flex justify-end gap-3'>
                            <button className="btn btn-primary" onClick={handleSubmit}>Save Changes</button>
                            <Link href={route('privacy-policy.index')} className="btn btn-secondary" onClick={toggleIsEdit}>Cancel</Link>
                        </div>
                    </>
                ) : (
                    <div className='relative'>
                        <ReactQuill
                            value={content}
                            readOnly={true}
                            theme={'bubble'}
                        />
                        {can.edit && (
                            <div className='absolute top-0 right-0' onClick={toggleIsEdit}>
                                <button className='border border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white rounded-md px-4 py-1'>Edit</button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
