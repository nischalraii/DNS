import React, { useState } from "react";
import { FaAngleDown } from "react-icons/fa6";
import { BsArrowBarLeft, BsArrowRight } from "react-icons/bs";
import { AiOutlineDelete } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";
import { router, useForm, usePage } from "@inertiajs/react";
import Swal from "sweetalert2";
import { handleError } from "@/Components/HandleToast";

const MegaMenuUI = ({ sub_categories, categories, menus }) => {

  const menuData = usePage().props.menus;



  const { data, setData, reset } = useForm({
    id: '',
    name: "",
    url: "",
    parent: "",
    order: "",
    category_key: '',
    sub_category_key: '',
    type: ""
  });

  const [parent, setParent] = useState(null);
  const [child, setChild] = useState(null);
  const [subChild, setSubChild] = useState(null);

  const [isOpen, setIsOpen] = useState(null);

  const toggleDropdown = (section) => {
    setParent((prev) => {
      if (prev === section) {
        return null; // Reset the parent if it equals the current section
      } else {
        return section; // Set the section as the new parent
      }
    });
    setChild(null);
    setSubChild(null);
  };

  const handleDetailClick = (detail) => {
    setIsOpen('add');
    setChild(detail);

    setSubChild(null);
    setData((prev) => ({
      ...prev, // Spread existing data to preserve values
      parent: detail, // Override the parent field
      name: "", // Explicitly reset other fields if necessary
      url: "",
      order: "",
      category_key: "",
      sub_category_key: "",
      type: "",
      id: '',
    }))
  };
  const handleNestedDetailClick = (nestedDetail) => {
    setSubChild((prev) => {
      if (prev === nestedDetail) {
        setData('parent', ''); // Clear the parent data
        return null; // Reset the parent if it equals the current section
      } else {
        return nestedDetail; // Set the section as the new parent
      }
    });    // Set the subchild and child value in the parent input
  };

  const handleEditClick = (name) => {
    setIsOpen('edit');

    const prevData = menus.find((check) => check.name === name);

    const extractKeyFromUrl = (url, key) => {
      // Use URLSearchParams to parse the query string
      const params = new URLSearchParams(url.split('?')[1]);
      return params.get(key); // Extract the specific key (category_key or sub_category_key)
    };

    setData((prev) => ({
      ...prev, // Spread the previous state
      id: prevData.id,
      name: prevData.name, // Update the name
      url: prevData.url, // Set the URL from prevData
      order: prevData.order, // Set the order from prevData
      parent: menus.find((check) => check.id === prevData.parent_id)?.name ?? "",
      type: prevData.type, // Set the type from prevData
      category_key:
        prevData.type === "category" ? extractKeyFromUrl(prevData.url, "category_key") : "",
      sub_category_key:
        prevData.type === "sub_category" ? extractKeyFromUrl(prevData.url, "sub_category_key") : "",
    }));
  };

  const handleDelete = (name) => {

    const prevData = menus.find((check) => check.name === name);

    Swal.fire({
      title: "Are you sure?",
      text: "All its child menu items will be deleted too?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm!"
    }).then((result) => {
      if (result.isConfirmed) {
        router.delete(route('menu-items.destroy',prevData.id), {
          preserveState: true, // Optionally preserve the state if needed
          preserveScroll: true,
          onError: () => {
            // Optionally perform actions on error
            handleError(error)
          }
        });
      }
    });
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (data.id) {
      router.put(route('menu-items.update', data.id), data, {
        preserveScroll: true,

        onSuccess: () => {
          setTimeout(() => {
            window.location.reload()
          }, 500)
        },
        onError: (error) => {
          handleError(error);
        },
      })
    } else {

      const formData = new FormData;

      formData.append('name', data.name);
      formData.append('url', data.url);
      if (data.parent) {
        formData.append('parent_id', menus.find((menu) => menu.name === data.parent)?.id)
      }
      formData.append('order', data.order);
      formData.append('type', data.type);

      router.post('/admin/menu-items', formData, {
        preserveScroll: true,
        onSuccess: () => {
          setTimeout(() => {
            window.location.reload()
          }, 500)
        },
        onError: (error) => {
          handleError(error)
        }
      });
    }
  };


  const handleAddColumn = () => {
    setIsOpen('add');
    reset();
  }



  const getDetailContent = (item) => {


    if (!item) return null;

    return (
      <div className="pl-4 group transition-all duration-300 ease-in-out">
        <div
          className="flex justify-between items-center text-sm cursor-pointer hover:bg-gray-100 hover:text-black py-2 px-2 rounded"
        >
          <p className="text-xs truncate p-1">{item.name || item}</p>
          <div className="hidden group-hover:block">
            <div className="flex justify-between text-xs rounded-md">
              <button onClick={(e) => {
                e.stopPropagation();

                handleEditClick(item)
              }}>
                <CiEdit className=" text-blue-600 text-lg rounded-lg" />
              </button>
              <button
                onClick={(e) => handleDelete(item)}
              >
                <AiOutlineDelete className=" text-red-600  text-lg  rounded-lg" />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  };

  return (
    <>
      <div className="flex items-start container gap-12 mt-8">
        
        <div className="border border-gray-300 bg-gray-700 text-white shadow-lg px-6 py-4 w-[30%] h-auto rounded-md">
          <button className="border bg-white text-black text-center p-2 w-full rounded-lg" onClick={handleAddColumn}>
            Add Column
          </button>
          <ul className="custom-scrollbar">
            {menuData.length > 0 && menuData.map((menu, index) => (
              <li key={index} className="relative py-2">
                <div
                  className="cursor-pointer flex items-center group py-2 justify-between text-sm font-medium hover:bg-gray-100 hover:text-black px-3 rounded transition-all"
                  onClick={() => toggleDropdown(menu.name)}
                >
                  <div className="flex items-center justify-between w-full ">
                    <h2 className="p-1">{menu.name}</h2>
                    <div className="hidden group-hover:block">
                      <div className="flex justify-end w-full gap-1 z-10 text-2xl rounded-md">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();

                            handleEditClick(menu.name)
                          }}
                        >
                          <CiEdit className="p-1 text-blue-600 border border-blue-600 rounded-lg" />
                        </button>
                        <button onClick={(e) => handleDelete(menu.name)}>
                          <AiOutlineDelete className="p-1 me-1 text-red-600 border border-red-600 rounded-lg" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <FaAngleDown
                    className={`transform transition-transform ${parent === menu.name ? "rotate-180" : "rotate-0"
                      }`}
                  />
                </div>
                {parent === menu.name && (
                  <div className="ml-4 mt-2 border-l border-gray-400">
                    {menu.children.map((menuChild) => {
                      const formattedKey = menuChild.name;
                      return (
                        <div key={menuChild.name} className="py-1">
                          <div
                            className="flex justify-between pr-2 items-center text-sm cursor-pointer group hover:bg-gray-100 hover:text-black py-1 rounded transition-all"
                            onClick={() => setChild((prev) => (prev === menuChild.name ? null : menuChild.name))}
                          >
                            <div className="flex w-full justify-between pe-1">
                              <div className="flex items-center">
                                <BsArrowRight className="mr-2 -ml-[1px] text-gray-400 text-xs group-hover:text-black hover:text-black" />
                                <span className="p-1">{formattedKey}</span>
                              </div>
                              <div className="hidden group-hover:block">
                                <div className="flex justify-end w-full items-center gap-1 text-2xl rounded-md">
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleEditClick(formattedKey)
                                    }
                                    }
                                  >
                                    <CiEdit className="p-1 text-blue-600 border border-blue-600 rounded-lg" />
                                  </button>
                                  <button onClick={(e) => handleDelete(formattedKey)}
                                  >
                                    <AiOutlineDelete className="p-1 text-red-600 border border-red-600 rounded-lg" />
                                  </button>
                                </div>

                              </div>
                            </div>
                            <FaAngleDown
                              className={`transform transition-transform text-xs ${child === menuChild.name ? "rotate-180" : "rotate-0"
                                }`}
                            />
                          </div>
                          {child === menuChild.name && (
                            <div className="pl-4 mt-1">
                              {menuChild.children.map((menuSubChild) => getDetailContent(menuSubChild.name))}
                              <button className="p-1 text-left ml-5 text-xs cursor-pointer rounded-md hover:bg-gray-100 hover:text-black py-2 px-2 w-full"
                                onClick={e => {
                                  setData((prev) => ({
                                    ...prev, // Spread existing data to preserve values
                                    parent: menuChild.name, // Override the parent field
                                    name: "", // Explicitly reset other fields if necessary
                                    url: "",
                                    order: "",
                                    category_key: "",
                                    sub_category_key: "",
                                    type: "",
                                    id: '',
                                  }));
                                  setIsOpen('add')
                                }}
                              >Add another column</button>

                            </div>
                          )}
                        </div>
                      );
                    })}
                    <div
                      className="flex gap-1 items-center text-sm cursor-pointer group hover:bg-gray-100 hover:text-black py-1 rounded transition-all"
                      onClick={() => { handleDetailClick(parent) }}
                    >
                      <BsArrowRight className="mr-2 -ml-[1px] text-gray-400 text-xs group-hover:text-black hover:text-black" />
                      <span className="p-1">Add another columns</span>
                    </div>
                  </div>
                )}

              </li>
            ))}
          </ul>

        </div>
        {isOpen && (
          <div className={`border bg-no-repeat bg-cover shadow text-black  border-gray-300 rounded-lg px-10 w-[70%] pt-5 ${data.id ? 'bg-gray-200 text-black' : 'bg-white'}`}>
            <form className="my-4">
              <div>
                <h1 className="text-lg mb-4">{data.id ? 'Edit' : 'Add'} Menu Data</h1>
                <label className="text-sm">Name</label>
                <input
                  className="border focus:ring-0 bg-transparent border-gray-400 p-2 mt-2 w-full rounded-lg focus:outline-none"
                  value={data.name}
                  onChange={(e) => setData("name", e.target.value)}
                />
              </div>
              <div className="row mt-4">
                <div className={` form-group mb-3 ${(data.type === "category" || data.type === "sub_category") ? "col-6" : "w-100"} bg-tra`}>
                  <label htmlFor="type" className='mb-2'>Type</label>
                  <select
                    id="type"
                    className={`border w-full border-gray-400 rounded-lg bg-transparent ${data.id ? ' text-black' : 'bg-white'}`}
                    value={data.type}
                    onChange={e => setData((prev) => ({
                      ...prev,
                      type: e.target.value,
                      url: '',
                      sub_category_key: '',
                      category_key: '',
                    }))
                    }
                  >
                    <option value="" disabled selected>Select Menu Type</option>
                    <option value="link" className={`${data.id && ' text-black'}`}>Link</option>
                    <option value="category" className={`${data.id && ' text-black'}`}>Category</option>
                    <option value="sub_category" className={`${data.id && ' text-black'}`}>Sub Category</option>
                  </select>
                </div>

                <div className={`form-group mb-3 ${data.type === "category" ? "col-6" : "d-none"}`}>
                  <label htmlFor="type" className='mb-2'>Category</label>
                  <select
                    id="type"
                    className={`border border-gray-400 w-full text-black rounded-lg bg-transparent`}
                    value={data.category_key}
                    onChange={e => {
                      setData((prev) => ({
                        ...prev,
                        category_key: e.target.value,
                        url: `/shop?category_key=${categories.find((cat)=>cat.key===e.target.value).slug}`,
                        sub_category_key: '',
                        type: 'category',
                      }))
                    }}
                  >
                    <option value="" disabled selected>Select Category</option>
                    {categories.length > 0 && categories.map((cat, idx) => {
                      return (
                        <option value={cat.key} key={idx} className={`${data.id && ' text-black'}`}>{cat.name}</option>
                      )
                    })}

                  </select>
                </div>

                <div className={`form-group mb-3 ${data.type === "sub_category" ? "col-6" : "d-none"}`}>
                  <label htmlFor="type" className='mb-2'>Sub Category</label>
                  <select
                    id="type"
                    className="border border-gray-400 w-full text-black rounded-lg bg-transparent"
                    value={data.sub_category_key}
                    onChange={e => {
                      setData((prev) => ({
                        ...prev,
                        sub_category_key: e.target.value,
                        url: `/shop?sub_category_key=${sub_categories.find((sub)=>sub.key===e.target.value).slug}`,
                        category_key: '',
                        type: 'sub_category',
                      }))
                    }}
                  >
                    <option value="">Select Category</option>
                    {sub_categories.map((cat, idx) => {
                      return (
                        <option value={cat.key} key={idx} className={`${data.id && ' text-black'}`}>{cat.name}</option>
                      )
                    })}

                  </select>
                </div>
              </div>
              <div className="">
                <label className="text-sm">URL</label>
                <input
                  className={`border bg-transparent focus:ring-0 disabled:bg-gray-100 disabled:cursor-not-allowed border-gray-300 p-2 w-full mt-2 rounded-lg focus:outline-non`}
                  value={data.url}
                  onChange={(e) => setData("url", e.target.value)}
                  disabled={data.type !== 'link'}

                />
              </div>
              <div className="flex justify-between gap-4 my-4">
                <div className="w-full">
                  <label className="text-sm">Parent</label>
                  <input
                    className={`border p-2 my-2 w-full disabled:bg-gray-100  rounded-lg bg-transparent focus:outline-none cursor-not-allowed`}
                    value={data.parent} // Ensure formData.parent is correctly linked
                    onChange={(e) => setData("parent", e.target.value)}
                    disabled
                  />

                </div>

                <div className="w-full">
                  <label className="text-sm">Order</label>
                  <input
                    className="border border-gray-400 focus:ring-0 bg-transparent p-2 my-2 w-full rounded-lg focus:outline-none"
                    value={data.order}
                    onChange={(e) => setData("order", e.target.value)}
                  />
                </div>
              </div>

              <div className="md:flex justify-end gap-4 items-center">
                <button
                  type="button"
                  className="border border-blue-600 flex gap-2 items-center text-blue-600 px-4 py-2 rounded-lg"
                  onClick={handleSubmit}
                >
                  {data.id ? 'Update Details' : 'Add New Menu'} <BsArrowRight className="text-xl" />
                </button>
                <button
                type="button"
                className="border border-red-600 flex items-center gap-2 text-red-600 px-4 py-2 rounded-lg"
                onClick={()=>setIsOpen(null)}
              >
                Cancel <BsArrowBarLeft className="text-xl" />
              </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </>
  );
};

export default MegaMenuUI;