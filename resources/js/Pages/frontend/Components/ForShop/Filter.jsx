import React from 'react'
import { IoIosArrowDown } from "react-icons/io";
import { BsFillFilterCircleFill } from "react-icons/bs";
import { RiResetLeftFill } from 'react-icons/ri';

const Filter = ({ categories, brands, selectedBrand, handleBrandSelect, selectedCategory, handleCategorySelect, selectedSort, selectedValue, setSelectedValue, handleSortSelect, handleFilter, handleReset }) => {
     return (
          <>
               <div className='py-20 md:flex justify-between'>
                    <div className='flex items-center gap-3 mb-5 md:mb-0 '>
                         <h2 className='font-medium text-xl '>Show: </h2>
                         <div className='relative group'>
                              <button className='border p-px px-2 rounded border-gray-400  text-base flex gap-1 items-center'>{selectedValue}<IoIosArrowDown /></button>
                              <ul className='z-10 group-hover:block hidden absolute text-gray-700 pt-1 shadow w-full'>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 block whitespace-nowrap cursor-pointer' onClick={e=>setSelectedValue(12)}>12</li>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 block whitespace-nowrap cursor-pointer' onClick={e=>setSelectedValue(16)}>16</li>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 block whitespace-nowrap cursor-pointer' onClick={e=>setSelectedValue(20)}>20</li>
                              </ul>
                         </div>
                    </div>
                    <div className='flex md:flex-nowrap flex-wrap gap-8 items-center'>
                         <h2 className='font-medium text-xl'>Filter:</h2>

                         <div className='relative group'>
                              <button className='flex items-center justify-between border-b border-gray-500 pb-1 md:w-36'>{selectedSort?(selectedSort==="ASC"?"Low to High":"High to Low"):"Sort By"}<IoIosArrowDown /></button>
                              <ul className='z-10 group-hover:block hidden absolute text-gray-700 pt-1 shadow md:w-full w-auto'>
                                   {/* <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer'>Best Match</li> */}
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer' onClick={e=>handleSortSelect("ASC")}>Low to High</li>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer' onClick={e=>handleSortSelect("DESC")}>High to Low</li>
                              </ul>
                         </div>

                         <div className="relative group">
                              <button className="flex items-center justify-between border-b border-gray-500 pb-1 md:w-36">
                                   {selectedBrand?.name ?? "Brand"} <IoIosArrowDown />
                              </button>
                              <ul className="z-10 group-hover:block hidden absolute text-gray-700 pt-1 shadow md:w-full w-auto">
                                   {brands.length ? brands.map((brand) => (
                                        <li key={brand.key} className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer" onClick={e => handleBrandSelect(brand)}>
                                             {brand.name}
                                        </li>
                                   )) : (
                                        <li className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer">
                                             No Brands Available
                                        </li>
                                   )}
                              </ul>
                         </div>

                         <div className='relative group'>
                              <button className='flex items-center justify-between border-b border-gray-500 pb-1 md:w-36'>{selectedCategory?.name ?? "Category"} <IoIosArrowDown /></button>

                              <ul className='z-10 group-hover:block hidden absolute text-gray-700 pt-1 shadow md:w-full w-auto'>
                                   {categories.length > 0 ? categories.map((category) => (
                                        <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer' onClick={e=>handleCategorySelect(category)}>{category.name}</li>
                                   )):(
                                        <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer'>No Category Available</li>
                                   )}

                              </ul>
                         </div>

                         <div className='relative group'>
                              <button className='flex items-center justify-between border-b border-gray-500 pb-1 md:w-36'>Size <IoIosArrowDown /></button>
                              <ul className='z-10 group-hover:block hidden absolute text-gray-700 pt-1 shadow md:w-full w-auto'>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer'>S</li>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer'>M</li>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer'>L</li>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer'>XL</li>
                              </ul>
                         </div>

                         <div className='relative group'>
                              <button className='flex items-center justify-between border-b border-gray-500 pb-1 md:w-36'>Price <IoIosArrowDown /></button>
                              <ul className='z-10 group-hover:block hidden absolute text-gray-700 pt-1 shadow md:w-full w-auto'>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer'>Rs.0 - Rs. 5k</li>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer'>Rs. 5k - Rs. 10k</li>
                                   <li className='rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer'>Rs. 10k - Rs. 20k</li>
                              </ul>
                         </div>

                         <div className='flex gap-3 text-2xl'>
                              <button title='filter' onClick={e=>handleFilter()}><BsFillFilterCircleFill className='md:ml-5' /></button>
                              <button title='clear' onClick={e=>handleReset()}><RiResetLeftFill className='hover:rotate-[-360deg] duration-500' /></button>
                         </div>
                    </div>
               </div>
          </>
     )
}

export default Filter