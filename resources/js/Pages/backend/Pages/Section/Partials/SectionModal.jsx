import ApiPaginationComponent from "@/Components/ApiPaginationComponent";
import { handleError } from "@/Components/HandleToast";
import { router } from "@inertiajs/react";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { IoClose } from "react-icons/io5";

const SectionModal = ({ isOpen, section, click }) => {

    const selectedKeys = section.products
        .map((product) => product.key)
        .filter(Boolean);

    const [title, setTitle] = useState(section?.title || "");

    const [products, setProducts] = useState(null);

    const [selectedProds, setSelectedProds] = useState(selectedKeys ?? [])
    const modalRef = useRef(null);

    const [currentPage, setCurrentPage] = useState(1);

    const fetchProducts = async () => {
        try {
            const params = new URLSearchParams();

            if (currentPage) params.append('page', currentPage);
            params.append('perPage', 8);

            const queryString = params.toString();
            const response = await fetch(`/api/products?${queryString}`);

            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }

            const data = await response.json();

            setProducts(data);
        } catch (error) {
            handleError(error);
        }
    };

    if (!isOpen) return null;

    useEffect(() => {
        const handleClick = (e) => {
            if (modalRef.current && !modalRef.current.contains(e.target)) {
                click();
            }
        };
        document.addEventListener("mousedown", handleClick);
        return () => {
            document.removeEventListener("mousedown", handleClick);
        }
    })

    const handleProductSelect = (item) => {
        if (!selectedProds.includes(item.key)) {
            if (selectedProds.length > 3) {
                toast.error('Section can only have 4 products');
                return;
            }
        }
        setSelectedProds((prev) => {
            if (prev.includes(item.key)) {
                return prev.filter((prod) => prod !== item.key)
            }
            else {
                return [...prev, item.key]
            }
        })
    }

    const handlePageChange = (page) => {
        setCurrentPage(page);
    }

    const handleSave = (e) => {
        e.preventDefault();

        const formData = new FormData

        formData.append('_method', "PUT")
        formData.append('title', title)
        selectedProds.forEach((prod, index) => {
            formData.append(`products[${index}]`, prod);
        });

        router.post(route('sections.update', section.id), formData, {
            onSuccess: () => {
                click()
            },
            onError: (error) => {
                handleError(error)
            }
        })
    }

    useEffect(() => {
        fetchProducts()
    }, [currentPage])



    return (
        <>
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[12000] ">
                <div
                    ref={modalRef}
                    className="bg-white border border-gray-300 rounded-xl w-[100vh] max-h-[90vh]  shadow-md  relative "
                >
                    <div className="bg-white flex items-center justify-between rounded-t-xl p-4 border-b sticky top-0">
                        <h2 className="text-xl font-medium">Edit {section.title}</h2>
                        <button onClick={click}>
                            <IoClose className="stroke-1 size-7" />
                        </button>
                    </div>
                    <div className="mx-8 my-2">
                        <div className="my-2  w-full">
                            <label className="text-sm font-semibold">Title</label>
                            <input
                                className="border border-gray-300 p-2 mt-2 w-full rounded-sm focus:outline-none"
                                value={title || ""}
                                onChange={(e) => setTitle(e.target.value)}
                            />
                        </div>

                        <div className='mt-4 ' > {/* Set modal size to md */}

                            <label className="text-sm font-semibold mb-2">Products</label>
                            <div className='grid grid-cols-2 gap-4'>
                                {products?.data.length > 0 && products?.data.map((product, index) => (
                                    <div key={index} md={6} className="d-flex justify-content-center" onClick={() => handleProductSelect(product)}                        >
                                        <div style={{ width: '150px' }} className={`d-flex rounded-3 border p-2 md:w-full ${selectedProds.some((selec) => selec === product.key) ? "bg-primary text-white" : "bg-white"}`} >
                                            <img
                                                variant="top"
                                                style={{ width: "50px", height: "50px" }}
                                                className='rounded-5 bg-black object-cover'
                                                src={`/images/${product.all_images[0]}` || 'https://via.placeholder.com/150'}
                                                alt={product.image}
                                            />
                                            <div className='d-flex flex-column ms-2'>
                                                <small className='fs-8 fw-lighter'>{product?.category ?? "No Category"}</small>
                                                <span>
                                                    {product.name}
                                                </span>
                                            </div>
                                            <input
                                                type="checkbox"
                                                name="productCheckbox"
                                                id="index"
                                                value={product.key}
                                                checked={selectedProds.some((selec) => selec.key === product.key)}
                                                onChange={() => handleProductSelect(product)}
                                                className='d-none'
                                            />

                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-2 flex justify-between my-auto">
                                <ApiPaginationComponent pagination={products?.links} handlePageChange={handlePageChange} />
                                <div className='flex gap-5 my-4 items-center justify-end'>
                                    <button className='px-6 py-2 rounded-md border border-blue-500 text-blue-500 hover:text-white hover:bg-blue-500'
                                        onClick={e => handleSave(e)}
                                    >Save</button>
                                    <button className='px-6 py-2 rounded-md  border border-red-500 text-red-500 hover:text-white hover:bg-red-500' >Cancel</button>
                                </div>
                            </div>

                        </div>



                    </div>

                </div>

            </div>
        </>
    );
};

export default SectionModal;


