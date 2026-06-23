import ApiPaginationComponent from "@/Components/ApiPaginationComponent";
import { useEffect, useRef, useState } from "react";
import { IoClose } from "react-icons/io5";
import toast from "react-hot-toast";

const RecommendModal = ({ isOpen, click, shownProds, setShownProds }) => {
    if (!isOpen) return null; // Move this outside of the hooks and component logic

    const [products,setProducts] = useState(null);
    const modalRef = useRef(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedProdsKeys, setSelectedProdsKeys] = useState(shownProds.length>0 && shownProds.map((prod)=>{
        return prod.key
    })||[]);
    const [selectedProds, setSelectedProds] = useState(shownProds||[]);
    const [title, setTitle] = useState("");

    const fetchProducts = async () => {
        try {
            const params = new URLSearchParams();
            if (currentPage) params.append("page", currentPage);
            params.append("perPage", 8);

            const queryString = params.toString();
            const response = await fetch(`/api/products?${queryString}`);

            if (!response.ok) {
                throw new Error(`Error: ${response.statusText}`);
            }

            const data = await response.json();
            setProducts(data);
        } catch (error) {
            toast.error("Failed to fetch products. Please try again.");
        }
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (modalRef.current && !modalRef.current.contains(e.target)) {
                click();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [click]);

    useEffect(() => {
        fetchProducts();
    }, [currentPage]);

    const handleProductSelect = (item) => {
        if (!selectedProdsKeys.includes(item.key)) {
            if (selectedProdsKeys.length >= 4) {
                toast.error("Recommendation list can only have 4 products");
                return;
            }
        }
        setSelectedProdsKeys((prev) =>
            prev.includes(item.key)
                ? prev.filter((prod) => prod !== item.key)
                : [...prev, item.key]
        );

        // Check if the product is already selected
        const isSelected = selectedProds.some((prod) => prod.key === item.key);

        // If the product is not selected and the limit is reached, show an error
        if (!isSelected && selectedProds.length >= 4) {
            toast.error("Recommendation list can only have 4 products");
            return;
        }

        // Update the selected products
        setSelectedProds((prev) =>
            isSelected
                ? prev.filter((prod) => prod.key !== item.key) // Remove if already selected
                : [...prev, item] // Add the product if not selected
        );
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    const handleSave = (e) => {
        e.preventDefault();
        setShownProds(selectedProds);

        click();
        // Perform save action, e.g., using router.post
        toast.success("Recommendation list updated successfully!");
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[12000]">
            <div
                ref={modalRef}
                className="bg-white border border-gray-300 rounded-xl w-[100vh] max-h-[90vh] shadow-md relative"
            >
                <div className="bg-white flex items-center justify-between rounded-t-xl p-4 border-b sticky top-0">
                    <button type="button" onClick={click}>
                        <IoClose className="stroke-1 size-7" />
                    </button>
                </div>
                <div className="mx-8 my-2">

                    <div className="mt-4">
                        <label className="text-sm font-semibold mb-2">Products</label>
                        <div className="grid grid-cols-2 gap-4">
                            {products?.data?.length > 0 &&
                                products.data.map((product, index) => (
                                    <div
                                        key={index}
                                        onClick={() => handleProductSelect(product)}
                                        className={`rounded-3 flex items-center gap-4 cursor-pointer border p-2 ${selectedProdsKeys.includes(product.key)
                                            ? "bg-primary text-white"
                                            : "bg-white"
                                            }`}
                                    >
                                        <img
                                            src={`/images/${product.all_images[0] || "https://via.placeholder.com/150"}`}
                                            alt={product.image}
                                            style={{ width: "50px", height: "50px" }}
                                            className="rounded-5 bg-black object-cover"
                                        />
                                        <div className="ms-2">
                                            <small>{product?.category || "No Category"}</small>
                                            <div>{product.name}</div>
                                        </div>
                                    </div>
                                ))}
                        </div>
                        <div className="mt-2 flex justify-between">
                            <ApiPaginationComponent
                                pagination={products?.links}
                                handlePageChange={handlePageChange}
                            />
                            <div className="flex gap-5 my-4 items-center justify-end">
                                <button
                                    type="button"
                                    className="px-6 py-2 rounded-md border border-blue-500 text-blue-500 hover:text-white hover:bg-blue-500"
                                    onClick={(e) => handleSave(e)}
                                >
                                    Save
                                </button>
                                <button
                                    type="button"
                                    className="px-6 py-2 rounded-md border border-red-500 text-red-500 hover:text-white hover:bg-red-500"
                                    onClick={click}
                                >
                                    Cancel
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RecommendModal;
