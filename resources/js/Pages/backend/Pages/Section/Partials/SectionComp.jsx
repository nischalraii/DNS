
import { motion } from "framer-motion";
import { useState } from "react";
import SectionModal from "./SectionModal";
import { Link } from "@inertiajs/react";


const SectionComp = ({ sections, links }) => {    
    console.log(sections);
    
    return (
        <div>
            {sections && sections.map((section, index) => {

                if (section.products.length < 5) {

                    while (section.products.length < 4) {
                        section.products.push('no-product')
                    }
                }

                const [isOpen, setIsOpen] = useState(false)

                const toggleModal = () => {
                    setIsOpen(!isOpen)
                }

                console.log(section);
                

                return (
                    <div className='my-8' key={index}>
                        {isOpen && <SectionModal isOpen={isOpen} initialLinks={links} section={section} click={toggleModal} />}
                        <div className='flex justify-between items-center'>

                            <div className='text-xl my-2 font-semibold'>
                                {section.title}
                            </div>
                            <div className='flex gap-5 my-4 items-center'>
                                <button className='px-4 py-1 rounded-lg border border-blue-500 text-blue-500 hover:text-white hover:bg-blue-500'
                                    onClick={toggleModal}
                                >Edit</button>
                                <button className='px-4 py-1 rounded-lg  border border-red-500 text-red-500 hover:text-white hover:bg-red-500' >Delete</button>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
                            {section.products.length > 0 && section.products.map((product, index) => (
                                <div key={index}>
                                    {product !== "no-product" ? (
                                        <motion.div
                                            className="relative"
                                            initial="rest"
                                            whileHover="hover"
                                            animate="rest"
                                        >

                                            <Link href={`/product-detail/${product?.id}`}>
                                                <img
                                                    src={product?.all_images[0] ? `/images/${product.all_images[0]}` : '/placeholder/no-image.png'}
                                                    alt={product?.name}
                                                    className="aspect-[3/3] object-cover rounded-lg"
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
                                            </Link>
                                            <motion.div
                                                className="absolute top-3 right-3 flex flex-col items-center gap-1" // Flexbox for vertical stacking
                                                variants={{
                                                    rest: {
                                                        opacity: 0,
                                                        scale: 0,
                                                        transition: { duration: 0.3 },
                                                    },
                                                    hover: {
                                                        opacity: 1,
                                                        scale: 1,
                                                        transition: { duration: 0.3 },
                                                    },
                                                }}
                                            >
                                            </motion.div>
                                        </motion.div>
                                    ) : (
                                        <>
                                            <motion.div
                                                key={index}
                                                className="relative"
                                                initial="rest"
                                                whileHover="hover"
                                                animate="rest"
                                            >
                                                <Link>
                                                    <img
                                                        src={'/placeholder/no-image.png'}
                                                        alt={product?.name}
                                                        className="aspect-[3/3] object-cover rounded-lg"
                                                    />
                                                </Link>
                                            </motion.div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}

export default SectionComp;
