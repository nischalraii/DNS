
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';
import { Link, router, useForm } from '@inertiajs/react';
import { useEffect, useRef, useState } from 'react';
import ReactQuill from 'react-quill'; // Import React-Quill
import 'react-quill/dist/quill.snow.css'; // Import styles for React-Quill
import { AiOutlineDelete } from 'react-icons/ai';
import { CiCirclePlus } from "react-icons/ci";
import { handleError } from '@/Components/HandleToast';
import toast from 'react-hot-toast';
import Select from 'react-select';
import RecommendModal from './Partials/RecommendModal';


export default function Create({ categories, brands }) {

    const formattedCategories = categories.map((cat) => {
        return {
            value: cat.key,
            label: cat.name
        }
    })
    const formattedBrands = brands.map((cat) => {
        return {
            value: cat.key,
            label: cat.name
        }
    })

    const { data, setData, post, errors } = useForm({
        name: '',
        price: '',
        discount_percent: 0,
        description: '',
        specification: [],
        sku: '',
        category_key: '',
        sub_category_key: '',
        brand_key: '',
        images: [],
        color: [],
        size: [],
        stockData: [],
        has_variant: false,
        has_multipleImage: false,
        recom_type: '',
    });

    const [stockData, setStockData] = useState([])
    const [uploadedImages, setUploadedImages] = useState([]); // Local state for FilePond files

    const [filteredSubCategories, setFilteredSubCategories] = useState([]);
    const [specificationInputs, setSpecificationInputs] = useState([{ key: '', value: '' }]);
    const [colorVariant, setColorVariant] = useState([]);
    const [sizeVariant, setSizeVariant] = useState([]);
    const [isOpen, setIsOpen] = useState(false);
    const [shownProds, setShownProds] = useState([]);

    const toggleModal = () => {
        setIsOpen(!isOpen)
    }


    const addColorVariant = (e, value) => {
        e.preventDefault();

        const found = colorVariant.find((color) => color.name === value);
        if (found) {
            toast.error(`${value} color variant already exist`)
            return;
        }

        if (colorVariant.length > 9) {
            toast.error('You can only have 10 color variant in a product.')
            return;
        }
        const previous = [...colorVariant]
        previous.push({ name: value, hex_code: '#999999' })
        setColorVariant(previous);
    };

    const addSizeVariant = (e, value) => {
        e.preventDefault();
        const found = sizeVariant.find((size) => size === value);
        if (found) {
            toast.error(`${value} size variant already exist`)
            return;
        }
        if (sizeVariant.length > 9) {
            toast.error('You can only have 10 size variant in a product.')
            return;
        }
        const previous = [...sizeVariant]
        previous.push(value)
        setSizeVariant(previous);
    };


    const handleRemoveColorVariant = (e, valueIndex) => {
        e.preventDefault()
        let updatedVariants = [...colorVariant];
        updatedVariants = updatedVariants.filter((_, idx) => idx !== valueIndex); // Remove the value at valueIndex
        setColorVariant(updatedVariants); // Update the state with the modified variant array

    };

    const handleRemoveSizeVariant = (e, valueIndex) => {
        e.preventDefault()
        let updatedVariants = [...sizeVariant];
        updatedVariants = updatedVariants.filter((_, idx) => idx !== valueIndex); // Remove the value at valueIndex
        setSizeVariant(updatedVariants); // Update the state with the modified variant array
    };

    const handleCategoryChange = async (item) => {

        const categoryKey = item.value;
        setData('category_key', categoryKey);

        if (categoryKey) {
            try {
                const response = await fetch(`/admin/products/sub_categories/${categoryKey}`);
                const subCategories = await response.json();
                setFilteredSubCategories(subCategories);
            } catch (error) {
                handleError(error)
            }
        } else {
            setFilteredSubCategories([]);
        }
        setData('sub_category_key', null);
    };

    const handleBrandChange = (item) => {
        setData('brand_key', item.value);
    };


    const handleFileChange = (filesArray) => {
        setUploadedImages(filesArray); // Keep the FilePond state local
    };

    // In the form submission, sync `uploadedImages` with `data.images`
    const handleSubmit = (e, status) => {
        e.preventDefault();

        const imageArray = Object.entries(uploadedImages).map(([key, value]) => ({ ...value }));
        console.log(imageArray);


        const formData = new FormData();
        Object.keys(data).forEach((key) => {
            if (key === 'color') {
                colorVariant.forEach((color, index) => {
                    formData.append(`color[${index}][name]`, color.name);
                    formData.append(`color[${index}][hex_code]`, color.hex_code);
                });
            } else if (key === 'size') {
                sizeVariant.forEach((size, index) => {
                    formData.append(`size[${index}]`, size);
                });
            } else if (key === 'specification') {
                specificationInputs.forEach((item, index) => {
                    formData.append(`specification[${index}][key]`, item.key);
                    formData.append(`specification[${index}][value]`, item.value);
                });
            } else if (key === 'stockData') {
                combinationArray.forEach((item, index) => {

                    formData.append(`stockData[${index}][color]`, item['variants'].find((it) => it.name === "Color").value);
                    formData.append(`stockData[${index}][size]`, item['variants'].find((it) => it.name === "Size").value);
                    formData.append(`stockData[${index}][sku]`, item.combined);
                    formData.append(`stockData[${index}][price]`, item.price);
                    formData.append(`stockData[${index}][stock]`, item.stock);
                });
            } else if (key === 'images' && imageArray.length) {

                const defaultImageArray = imageArray.filter((item) => data.has_multipleImage ? item.name !== "default" : item.name === "default");
                console.log(defaultImageArray);

                defaultImageArray.forEach((item, index) => {
                    formData.append(`images[${index}][name]`, item.name);
                    item.images.forEach((image, imageIndex) => {
                        formData.append(`images[${index}][images][${imageIndex}]`, image.file);
                    })
                })
            }else if(key === 'recom_type'){
                formData.append('recommend_type',data.recom_type);
                if(data.recom_type === "custom" && shownProds.length > 0){
                    shownProds.map((prod,index)=>{
                        formData.append(`recommended[${index}]`,prod.key)
                    })
                }
            } else {
                formData.append(key, data[key]);
            }
        });

        formData.append('status', status);

        router.post('/admin/products', formData, {
            preserveScroll: true,
            onError: (error) => {
                handleError(error);
            },
        });
    };

    // Handle changes for specification key-value pairs
    const handleSpecificationChange = (e, index) => {
        const { name, value } = e.target;
        const newSpecifications = [...specificationInputs];
        newSpecifications[index][name] = value;
        setSpecificationInputs(newSpecifications);
    };

    const addSpecification = () => {
        setSpecificationInputs([...specificationInputs, { key: '', value: '' }]);
    };

    const removeSpecification = (index) => {
        const newSpecifications = specificationInputs.filter((_, i) => i !== index);
        setSpecificationInputs(newSpecifications);
    };

    const handleHexSelect = (e, color) => {
        const newValues = [...colorVariant]; // Create a shallow copy of colorVariant

        // Find the color object and update its hex_code
        const colorToUpdate = newValues.find((newColor) => newColor.name === color);

        if (colorToUpdate) {
            colorToUpdate.hex_code = e.target.value; // Update the hex_code
        }

        setColorVariant(newValues); // Update the state with the modified array
    }

    const [combinationArray, setCombinationArray] = useState([]);

    // Generate combinations based on colorVariant and sizeVariant
    const generateCombinations = (colors, sizes) => {
        const combinations = [];

        colors.forEach((color) => {
            sizes.forEach((size) => {
                combinations.push({
                    combined: `${color.name}-${size}`, // Combined key (e.g., "blue-sm")
                    variants: [
                        { name: 'Color', value: color.name },
                        { name: 'Size', value: size },
                    ],
                    price: 0, // Default price
                    stock: 0, // Default stock
                });
            });
        });

        return combinations;
    };

    // Update combinationArray whenever colorVariant or sizeVariant changes
    useEffect(() => {
        const data = generateCombinations(colorVariant, sizeVariant);
        setCombinationArray(data);
    }, [colorVariant, sizeVariant]);

    // Handlers for updating stock and price
    const handleStockChange = (rowIndex, value) => {
        const newData = [...combinationArray];
        newData[rowIndex].stock = value;
        setCombinationArray(newData);
    };

    const handlePriceChange = (rowIndex, value) => {
        const newData = [...combinationArray];
        newData[rowIndex].price = value;
        setCombinationArray(newData);
    };

    const customStyles = {
        control: (provided) => ({
            ...provided,
            border: "1px solid #ccc", // Outer border
            boxShadow: "none", // Outer focus shadow
        }),
    };




    return (
        <AuthenticatedLayout>
            <div className="container mt-4 ">
                <div className="d-md-flex align-items-center justify-content-between">
                    <div className='card-body'>
                        <ol className="breadcrumb fs-sm mb-1">
                            <li className="breadcrumb-item active"><Link href={route('admin.dashboard')}>Home</Link></li>
                            <li className="breadcrumb-item active"><Link href={route('products.index')}>Products</Link></li>
                            <li className="breadcrumb-item active">Create</li>
                        </ol>
                        <h4 className="main-title mb-0">Create Product</h4>
                        <p className="text-secondary mt-1">Use the form below to create a new product. </p>
                    </div>

                </div>
                <form className=''>
                    <div className='pt-2 md:px-0'>
                        <div className="md:flex items gap-9">
                            <div className="flex-1">
                                <div className="mt-8 bg-white border p-6 w-full rounded-md">

                                    <h2 className="font-semibold mb-3 text-lg">General Information</h2>

                                    <h2 className="text-gray-500 font-semibold mb-2 text-sm">Product Name</h2>
                                    <div className="relative">
                                        <input type="text" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-md" id="name" value={data.name} onChange={e => setData('name', e.target.value)} />
                                        {errors.name && <div className="text-danger">{errors.name}</div>}
                                    </div>
                                    <div className='flex gap-4 '>

                                        <div className="w-full">
                                            <h2 className="text-gray-500 font-semibold mt-4 mb-2 text-sm">Price</h2>
                                            <input type="text" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-md" id="price" value={data.price} onChange={e => setData('price', e.target.value)} />
                                            {errors.price && <div className="text-danger">{errors.price}</div>}
                                        </div>

                                        <div className="w-full">
                                            <h2 className="text-gray-500 font-semibold mt-4 mb-2 text-sm">Discount(%)</h2>
                                            <input type="text" className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-md" id="discount_percent" value={data.discount_percent} onChange={e => setData('discount_percent', e.target.value)} />
                                            {errors.discount_percent && <div className="text-danger">{errors.discount_percent}</div>}
                                        </div>

                                        <div className="w-full">
                                            <h2 className="text-gray-500 font-semibold mt-4 mb-2 text-sm">Brand</h2>

                                            {/* <AutoComplete items={brands} onSelect={handleBrandChange} /> */}
                                            <Select options={formattedBrands} onChange={handleBrandChange} placeholder="Select Brand" styles={customStyles} />
                                        </div>
                                    </div>


                                </div>


                                {/* Specifications Section */}
                                <div className="mt-8 bg-white border p-6 w-full rounded-md">
                                    <div>
                                        <h2 className="font-semibold text-lg mb-3">Product Description</h2>
                                        <ReactQuill
                                            theme="snow"
                                            value={data.description}
                                            onChange={value => setData('description', value)} // Updated onChange handler
                                            placeholder="Enter Product Description"
                                            className="mb-3"
                                        />
                                        {errors.description && <div className="text-danger">{errors.description}</div>}

                                    </div>

                                    <div className='mt-8'>
                                        <div className="flex justify-content-between items-center mb-3">
                                            <h2 className="font-semibold text-lg">Specifications</h2>
                                            <button type="button" className=" w-auto text-2xl" onClick={addSpecification}><CiCirclePlus className='stroke-[0.5]' /></button>
                                        </div>
                                        {specificationInputs.map((spec, index) => (
                                            <div className="flex gap-8 justify-between items-center mb-3" key={index}>
                                                <div className="flex gap-4 w-full">
                                                    <div className="  w-full">
                                                        <input
                                                            type="text"
                                                            className="form-control rounded"
                                                            name="key"
                                                            placeholder="Key"
                                                            value={spec.key}
                                                            onChange={(e) => handleSpecificationChange(e, index)}
                                                        />
                                                    </div>
                                                    <div className=" w-full">
                                                        <input
                                                            type="text"
                                                            className="form-control rounded"
                                                            name="value"
                                                            placeholder="Value"
                                                            value={spec.value}
                                                            onChange={(e) => handleSpecificationChange(e, index)}
                                                        />
                                                    </div>
                                                </div>
                                                <div className="">
                                                    <button type="button" className="" onClick={() => removeSpecification(index)}>
                                                        <AiOutlineDelete className='text-red-500 text-xl' />
                                                        {/* <i className='ri-delete-bin-line' style={{ verticalAlign: 'middle' }}></i> */}
                                                    </button>
                                                </div>
                                            </div>
                                        ))}

                                    </div>


                                </div>
                            </div>


                            <div className="md:w-[40%] mt-4">
                                <div className="mt-4 bg-white border p-6 w-full rounded-md">
                                    <h2 className="font-semibold mb-3 text-lg">Categories</h2>
                                    <div className="relative">
                                        <h2 className="text-gray-500 font-semibold mb-2 text-sm">Category</h2>
                                        {/* <AutoComplete items={categories} onSelect={handleCategoryChange} /> */}
                                        <Select options={formattedCategories} placeholder="Select Category" onChange={handleCategoryChange} styles={customStyles} />
                                    </div>


                                    <h2 className="text-gray-500 mt-4 font-semibold mb-2 text-sm">Sub-Category</h2>
                                    {filteredSubCategories.length > 0 ? (
                                        <Select
                                            options={filteredSubCategories}
                                            value={data.sub_category_key ? { value: data.sub_category_key, label: filteredSubCategories.find(sub => sub.value === data.sub_category_key)?.label } : null}
                                            placeholder="Select Sub-Category"
                                            styles={customStyles}
                                            onChange={e => setData('sub_category_key', e.value)}
                                        />
                                    ) : (
                                        <div className="text-gray-500 text-sm">No sub-categories available</div>
                                    )}
                                    {/* <select className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-md pr-12" id="sub_category_key" value={data.sub_category_key} onChange={e => setData('sub_category_key', e.target.value)}>
                                        <option value="">{!filteredSubCategories.length ? "Select Category First" : "Select Sub-Category"}</option>
                                        {filteredSubCategories.map(sub_category => (
                                            <option key={sub_category.key} value={sub_category.key}>{sub_category.name}</option>
                                        ))}
                                    </select> */}


                                </div>

                            </div>
                        </div>



                        {/* Variants Section */}
                        <div className="mt-8 bg-white border p-6 w-full rounded-md">

                            <div className='flex gap-8 items-center'>
                                <div className='flex gap-2'>
                                    <input type="checkbox" className='rounded' checked={data.has_variant} onChange={() => setData('has_variant', !data.has_variant)} />
                                    <p className='text-gray-500 font-semibold text-sm'>Does your product have a Varient?</p>
                                </div>
                                {data.has_variant ? (
                                    <div className='flex gap-2'>
                                        <input type="checkbox" className='rounded' checked={data.has_multipleImage} onChange={() => setData('has_multipleImage', !data.has_multipleImage)} />
                                        <p className='text-gray-500 font-semibold text-sm'>Does your product varient have multiple images?</p>
                                    </div>
                                ) : (" ")}
                            </div>

                            {data.has_variant ? (
                                <>
                                    <h2 className="font-semibold text-lg my-3">Variant Section</h2>
                                    <div className='md:flex gap-12 '>
                                        <div className=' w-full'>
                                            <Variant key={0} title="Color" variant={colorVariant} handleFileChange={handleFileChange} onClick={addColorVariant} handleRemoveColorVariant={handleRemoveColorVariant} />
                                            {colorVariant.length > 0 && (
                                                <ColorPicker colorVariant={colorVariant} onSelect={handleHexSelect} />
                                            )}
                                        </div>
                                        <div className='w-full'>
                                            <Variant key={0} title="Size" variant={sizeVariant} handleFileChange={handleFileChange} onClick={addSizeVariant} handleRemoveColorVariant={handleRemoveSizeVariant} />
                                        </div>

                                    </div>
                                    <VariantTable handlePriceChange={handlePriceChange} handleStockChange={handleStockChange} combinationArray={combinationArray} />

                                </>
                            ) : (" ")}

                        </div>

                        {/* Recommendation Section */}
                        <div className="mt-8 bg-white border p-6 w-full rounded-md">

                            <div className='flex items-center gap-2 w-1/2 '>
                                <p className='text-gray-500 w-full font-semibold text-sm'>Recommend Product Using</p>
                                <select
                                    value={data.recom_type}
                                    onChange={e => setData('recom_type',e.target.value)}
                                    className='form-select text-sm border-gray-200 rounded-md focus:ring-0 focus:outline-none ring-0 focus:border-gray-200'>
                                    <option value="" disabled selected>Select Recommention Option</option>
                                    <option value="category">Category</option>
                                    <option value="sub_category">Sub Category</option>
                                    <option value="brand">Brand</option>
                                    <option value="custom">Custom</option>
                                </select>
                            </div>

                            {data.recom_type === "custom" && (
                                <>
                                    <div className='flex items-center justify-between'>
                                        <h2 className="font-semibold text-lg my-3">Recommendation List</h2>
                                        <div className='flex gap-5 my-4 items-center'>
                                            <button type='button' className='px-4 py-1 rounded-lg border border-blue-500 text-blue-500 hover:text-white hover:bg-blue-500'
                                                onClick={toggleModal}
                                            >Edit</button>
                                        </div>
                                    </div>
                                    <div className='grid grid-cols-4 '>
                                        {shownProds.length > 0 && shownProds.map((product, index) => {
                                            return (
                                                <div key={index}>
                                                    {product !== "no-product" ? (
                                                        <div>
                                                            <img
                                                                src={product?.all_images[0] ? `/images/${product.all_images[0]}` : '/placeholder/no-image.png'}
                                                                alt={product?.name}
                                                                className="aspect-[3/3] w-44 object-cover rounded-lg"
                                                            />
                                                            <div className="p-1 pt-3">
                                                                <p className="leading-5 pb-1">{product?.name}</p>
                                                                <div className="flex gap-4">
                                                                    {product?.price_after_discount !== product?.price ? (
                                                                        <>
                                                                            <p className="text-gray-500">
                                                                                <strike>Rs. {product?.price}</strike>
                                                                            </p>
                                                                            <p className="font-semibold text-red-500">
                                                                                Rs. {product?.price_after_discount}
                                                                            </p>
                                                                        </>
                                                                    ) : (
                                                                        <p className="font-semibold text-red-500">
                                                                            Rs. {product?.price}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div key={index}>
                                                            <Link>
                                                                <img
                                                                    src={'/placeholder/no-image.png'}
                                                                    alt={product?.name}
                                                                    className="aspect-[3/3] object-cover rounded-lg"
                                                                />
                                                            </Link>
                                                        </div>
                                                    )}
                                                </div>
                                            )
                                        })}
                                    </div>
                                </>
                            )}
                            <RecommendModal isOpen={isOpen} click={toggleModal} shownProds={shownProds} setShownProds={setShownProds} />

                        </div>

                        <ImageSection combinationArray={colorVariant} setImages={handleFileChange} has_variant={data.has_variant} setData={setData} images={uploadedImages} has_multipleImage={data.has_multipleImage} />

                    </div>
                    <div className='my-3 me-4'>
                        <button onClick={(e) => { handleSubmit(e, 'active') }} className="btn btn-primary w-auto float-end">Create Product</button>
                        <button onClick={(e) => { handleSubmit(e, 'draft') }} className="btn btn-outline-secondary me-3 w-auto float-end">Save As Draft</button>
                    </div>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}

function Variant({ title, variant, onClick, handleRemoveColorVariant }) {
    const [variantValue, setVariantValue] = useState('');

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault(); // Prevent form submission when Enter is pressed
            if (variantValue.trim() !== '') {
                onClick(e, variantValue); // Add the variant value
                setVariantValue(''); // Clear the input field
            }
        }
    };

    return (
        <div className=' flex flex-grow flex-col mb-4'>
            <div className="relative flex justify-content-between">
                <h2 className="text-gray-500 font-semibold mb-2 text-sm">Variant {title}</h2>
            </div>

            <div className="relative">
                <input
                    type="text"
                    value={variantValue}
                    // placeholder={values.map((mp)=>{return mp})}
                    onChange={(e) => {
                        setVariantValue(e.target.value);
                    }}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-md pr-12" // Adds margin to the right for spacing between the input and button
                    style={{ flexGrow: 1 }} // Ensures the input takes up available space
                    onKeyDown={handleKeyDown}

                />

                {variantValue !== "" && (
                    <button
                        className="absolute top-1/2 right-3 transform -translate-y-1/2 px-4 py-1 text-white bg-primary rounded-md text-sm"
                        onClick={(e) => {
                            onClick(e, variantValue);
                            setVariantValue(''); // Clear the input field
                        }}
                    >
                        Save
                    </button>
                )}
            </div>


            <div className='mt-2'>
                {variant.map((item, idx) => (
                    <span key={idx} className="badge bg-primary me-2 rounded ps-2 mt-2">
                        {item.name ?? item}
                        <button
                            type="button"
                            className="btn-close btn-close-white ms-2"
                            aria-label="Close"
                            onClick={e => handleRemoveColorVariant(e, idx)} // Handle remove logic
                        ></button>
                    </span>
                ))}
            </div>


        </div>
    )
}

function ColorPicker({ colorVariant, onSelect }) {


    return (
        <div className="grid grid-cols-2 pt-2 gap-4 max-h-40 border overflow-hidden overflow-y-scroll">
            {colorVariant && colorVariant.length > 0 && colorVariant.map((color) => {
                return (
                    <div className='flex gap-3 items-center justify-center'>
                        <span className='text-md w-1/2 text-end'>{color.name}</span>
                        <div className='w-1/2'>
                            <input type="color" name={color.name} id={color.name} value={color.hex_code} className=' border-none size-8 ' onChange={e => onSelect(e, color.name)} />
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

function VariantTable({ handlePriceChange, handleStockChange, combinationArray }) {

    useEffect(() => {
        console.log(combinationArray);
    }, [combinationArray])

    return (
        <div className='mt-4  overflow-x-scroll'>
            <h2 className="text-gray-500 font-semibold mb-2 text-sm">Variant Table</h2>
            <table className="border text-center p-4 mt-2 w-full">
                <thead>
                    <tr className="bg-gray-100 ">
                        <th className="p-2 font-semibold border-b">Color</th>
                        <th className="p-2 font-semibold border-b">Size</th>
                        <th className="p-2 font-semibold border-b">SKU</th>
                        <th className="p-2 font-semibold border-b">Stock</th>
                        <th className="p-2 font-semibold border-b">Price</th>
                    </tr>
                </thead>
                <tbody>
                    {combinationArray.length > 0 ? combinationArray.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            <td className="p-2 border-b">
                                {row['variants'].find((item) => item.name === "Color").value}
                            </td>
                            <td className="p-2 border-b">
                                {row['variants'].find((item) => item.name === "Size").value}
                            </td>
                            <td className="p-2 border-b">
                                {row['combined']}
                            </td>
                            <td className='p-2 border-b w-[20%]'>
                                <input
                                    type="number"
                                    value={row.stock}
                                    onChange={(e) => handleStockChange(rowIndex, e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()} // Prevent Enter key default behavior
                                    className="p-2 border rounded w-100"
                                    min={0}
                                />
                            </td>

                            <td className='p-2 border-b w-[20%]'>
                                <input
                                    type="number"
                                    value={row.price}
                                    onChange={(e) => handlePriceChange(rowIndex, e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && e.preventDefault()} // Prevent Enter key default behavior
                                    className="p-2 border rounded w-100"
                                    min={0}
                                />
                            </td>
                        </tr>
                    )) : (<>
                        <tr className='w-full'><td colSpan={'100%'} className='py-2 text-muted text-sm text-center '>Please add both color and size</td></tr>
                    </>)}
                </tbody>
            </table>
        </div>
    );
}


function ImageSection({ combinationArray, has_variant, setData, setImages, has_multipleImage }) {


    const [selected, setSelected] = useState(null);
    const [combinations, setCombinations] = useState({});

    const handleFileChange = (event) => {

        const files = Array.from(event.target.files);

        // Prevent uploading more than 4 images per combination
        if (files.length + (combinations[selected ?? "default"]?.images?.length || 0) > 4) {
            toast.error('You can only upload a maximum of 4 images.');
            return;
        }

        const previewImages = files.map(file => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            return new Promise((resolve) => {
                reader.onload = () => resolve({ name: file.name, src: reader.result, file });
            });
        });

        Promise.all(previewImages).then(newImages => {
            setCombinations(prevCombinations => ({
                ...prevCombinations,
                [selected ?? "default"]: {
                    name: selected ?? "default",
                    images: [
                        ...(prevCombinations[selected ?? "default"]?.images || []),
                        ...newImages
                    ]
                }
            }));
        });

        setImages(combinations);
    };

    const handleDeleteImage = (e, imageIndex) => {
        e.preventDefault();
        setCombinations(prevCombinations => ({
            ...prevCombinations,
            [selected ?? "default"]: {
                ...prevCombinations[selected ?? "default"],
                images: prevCombinations[selected ?? "default"].images.filter((_, idx) => idx !== imageIndex)
            }
        }));
    };

    useEffect(() => {
        setImages(combinations);
    }, [combinations])

    useEffect(() => {
        console.log(selected);
    }, [selected])

    useEffect(() => {
        if (has_multipleImage) {
            setSelected("none");
        } else {
            setSelected(null);
        }
    }, [has_multipleImage])

    useEffect(() => {

        if (has_multipleImage) {
            console.log("Dasds");

            const updatedCombinations = combinationArray.map((item) => {
                // Check if the item exists in combinations
                const existingCombination = combinations[item];
                if (existingCombination) {
                    // Return existing combination
                    return { name: item.name, ...existingCombination };
                } else {
                    // Create a new combination if it doesn't exist
                    return { name: item.name, images: [] };
                }
            });

            // Convert the updatedCombinations array back to an object for state
            const newCombinations = updatedCombinations.reduce((acc, combination) => {
                acc[combination.name] = combination;
                return acc;
            }, {});

            setCombinations(newCombinations);
        }
    }, [combinationArray, has_multipleImage]);


    return (
        <div className="mt-8 bg-white border p-6 w-full rounded-md">
            <h2 className="font-semibold text-lg my-3">Image Section</h2>

            {has_multipleImage ? (

                <div className="flex gap-2 items-center">

                    <h3 className="text-sm font-medium">Upload Images for</h3>
                    <select
                        className="cursor-pointer px-2 py-1  w-48 border rounded hover:bg-gray-100"
                        value={selected ?? "none"}
                        onChange={(e) => setSelected(e.target.value)} // When an option is selected
                    >
                        <option value="none" selected>Select option</option>
                        {combinationArray.map((row, index) => (
                            <option key={index} value={row.name} >
                                {row.name}
                            </option>
                        ))}
                    </select>
                </div>
            ) : (
                <div className={`flex gap-2 items-center ${!has_variant ? 'show' : 'hidden'}`}>
                    <h3 className={`text-sm font-medium `} >Product in stock</h3>
                    <input
                        type='number'
                        className="cursor-pointer px-2 py-1  w-48 border rounded hover:bg-gray-100"
                        onChange={(e) => setData('stock', e.target.value)} // When an option is selected
                    />
                </div>
            )}

            <div className="mt-4">

                {/* Custom File Input Area */}
                <div
                    className={`custom-file-input mb-4 cursor-pointer border p-4 rounded-md text-center text-blue-500 hover:bg-blue-50 ${selected === "none" ? "hidden" : ""}`}
                    onClick={() => document.getElementById('fileInput').click()}
                >
                    Click to add images
                </div>

                {/* Hidden File Input */}
                <input
                    type="file"
                    id="fileInput"
                    name="files[]"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                />

                <div className="flex flex-wrap gap-4">
                    {combinations[selected ?? "default"]?.images?.map((img, idx) => (
                        <div key={idx} className="relative w-32 h-32 border p-2 rounded-md">
                            {/* Delete Button */}
                            <button
                                onClick={(e) => handleDeleteImage(e, idx)}
                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center shadow hover:bg-red-600"
                            >
                                &times;
                            </button>
                            {/* Image Preview */}
                            <img
                                src={img.src}
                                alt={img.name}
                                className="object-cover w-full h-full rounded"
                            />
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}


