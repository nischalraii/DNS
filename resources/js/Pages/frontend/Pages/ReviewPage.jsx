import React, { useEffect, useState } from "react";
import Product from "../Data/Product.json";
import { CiFilter } from "react-icons/ci";
import { HiArrowsUpDown } from "react-icons/hi2";
import ReviewComp from "../Components/ForReview/ReviewComp";
import { Pagination, Stack } from "@mui/material";
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import { handleError } from "@/Components/HandleToast";
// import Rating from "@mui/material/Rating";

const ReviewPage = ({ product, reviews }) => {

  const [star, setStar] = useState(null);
  const [sort, setSort] = useState("Latest");
  const [data, setData] = useState({});
  const [starCount, setStarCount] = useState({});
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [width, setWidth] = useState({
    star_5: 0,
    star_4: 0,
    star_3: 0,
    star_2: 0,
    star_1: 0,
  })

  const fetchReviews = async () => {
    try {
      const params = new URLSearchParams();

      if (star) params.append('star', star);
      if (sort) params.append('sort_order', sort);
      if (currentPage) params.append('page', currentPage);

      const queryString = params.toString();
      const response = await fetch(`/api/reviews/${product.key}?${queryString}`);

      if (!response.ok) {
        throw new Error(`Error: ${response.statusText}`);
      }

      const received = await response.json();

      setData(received.data.data);
      setStarCount(received.count);
      setCurrentPage(received.data.current_page);
      setTotalPages(received.data.last_page);
    } catch (error) {
      handleError(error);
    }
  };

  console.log(totalPages);



  if (!product) {
    return (
      <div className="container text-center pt-16 px-4 md:px-0">
        <h2 className="pb-4 text-2xl font-semibold">Product not found</h2>
        <Link href="/shop">
          <button className="bg-black text-white p-2 px-5 ">
            Back to Shop
          </button>
        </Link>
      </div>
    );
  }

  const handlePageChange = (event, page) => {
    setCurrentPage(page); // Update current page state
  };

  useEffect(() => {
    fetchReviews();
  }, [])

  useEffect(() => {
    fetchReviews();
  }, [sort, star])

  useEffect(() => {
    fetchReviews(currentPage);
  }, [currentPage]);

  useEffect(() => {
    setWidth({
      star_5: parseFloat((starCount.star_5 * 100) / starCount.total).toFixed(2),
      star_4: (starCount.star_4 * 100) / starCount.total,
      star_3: (starCount.star_3 * 100) / starCount.total,
      star_2: (starCount.star_2 * 100) / starCount.total,
      star_1: (starCount.star_1 * 100) / starCount.total,
    });
  }, [starCount]);


  return (
    <GuestLayout>
      <div className="container mt-8 md:mt-16 px-4 md:px-0">
        <div className="md:flex gap-5">
          <div className="md:w-[45%]">
            <div className="sticky top-8">
              <div className="border flex items-center gap-1 rounded border-gray-300 mb-6">
                <img
                  src={`/images/${product?.all_images[0]}`}
                  alt={product?.name}
                  className="size-32 rounded-l object-cover"
                />
                <div className="p-4">
                  <h2 className="text-lg leading-5 font-medium mb-2">
                    {product?.name}
                  </h2>
                  <p className="">Rs. {product?.price}</p>
                </div>
              </div>

              <div className="border rounded border-gray-300 p-5 mb-7 md:mb-0">
                <h2 className="font-medium text-lg mb-6">Averge Rating</h2>
                <div className="flex items-center gap-12 justify-center">
                  <div className="text-center">
                    <h2 className="text-5xl font-medium">{starCount.average_rating}/5</h2>
                    <p>({starCount.total} Reviews)</p>
                  </div>
                  <div>
                    <div className="rounded-full h-1 w-40 mb-5 flex gap-3 items-center">
                      <p>5</p>
                      <div className={`w-[${width.star_5}%] bg-black rounded-full text-[2.5px]`}>
                        1
                      </div>
                    </div>
                    <div className="rounded-full h-1 w-40 mb-5 flex gap-3 items-center">
                      <p>4</p>
                      <div className={`w-[${width.star_4}%] bg-black rounded-full text-[2.5px]`}>
                        1
                      </div>
                    </div>
                    <div className="rounded-full h-1 w-40 mb-5 flex gap-3 items-center">
                      <p>3</p>
                      <div className={`w-[${width.star_3}%] bg-black rounded-full text-[2.5px]`}>
                        1
                      </div>
                    </div>
                    <div className="rounded-full h-1 w-40 mb-5 flex gap-3 items-center">
                      <p>2</p>
                      <div className={`w-[${width.star_2}%] bg-black rounded-full text-[2.5px]`}>
                        1
                      </div>
                    </div>
                    <div className="rounded-full h-1 w-40 flex gap-3 items-center">
                      <p className="ml-1">1</p>
                      <div className={`w-[${width.star_1}%] bg-black rounded-full text-[2.5px]`}>
                        1
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:w-[55%] md:border-l border-gray-300  md:pl-5 py-3">
            <div>
              <div className="md:flex justify-between border-b pb-3 mb-8">
                <h2 className="font-medium pb-5 md:pb-0 text-xl md:text-base">Product Review</h2>
                <div className="flex">
                  <div className="group relative">
                    <button className="flex items-center gap-2 ">
                      <HiArrowsUpDown />
                      Sort: {sort}
                    </button>
                    <ul className="z-10 group-hover:block hidden absolute text-gray-700 pt-1 shadow md:w-full w-auto">
                      <li className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer" onClick={() => setSort("Latest")}>
                        Latest
                      </li>
                      <li className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer" onClick={() => setSort("Oldest")}>
                        Oldest
                      </li>
                    </ul>
                  </div>

                  <hr className="h-full border mx-4" />

                  <div className="group relative">
                    <button className="flex items-center gap-2">
                      <CiFilter />Filter: {star ? `Star ${star}` : "All Stars"}
                    </button>
                    <ul className="z-10 group-hover:block hidden absolute text-gray-700 pt-1 shadow md:w-full w-auto">
                      <li className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer" onClick={() => setStar(null)}>
                        All Stars
                      </li>
                      <li className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer" onClick={() => setStar(5)}>
                        Star 5
                      </li>
                      <li className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer" onClick={() => setStar(4)}>
                        Star 4
                      </li>
                      <li className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer" onClick={() => setStar(3)}>
                        Star 3
                      </li>
                      <li className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer" onClick={() => setStar(2)}>
                        Star 2
                      </li>
                      <li className="rounded-t bg-gray-200 hover:bg-gray-300 p-2 px-4 block whitespace-nowrap cursor-pointer" onClick={() => setStar(1)}>
                        Star 1
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 justify-between gap-5">
                {data.length > 0 ? data.map((item, idx) => (
                  <ReviewComp review={item} />
                )) : (
                  <div className="text-center">
                    No Reviews Yet
                  </div>
                )}
              </div>
            </div>
            <div className="flex justify-center mt-8">
              <Stack spacing={2}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={handlePageChange}
                  color="primary"
                />
              </Stack>
            </div>
          </div>
        </div>
      </div>
    </GuestLayout>
  );
};

export default ReviewPage;
