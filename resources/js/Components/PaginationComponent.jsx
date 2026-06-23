import { router } from '@inertiajs/react';
import React from 'react';

const PaginationComponent = ({ links }) => {
    if (!links || links.total === 0) {
        return <p className="text-gray-500 text-center">{""}</p>;
    }

    const totalPages = Math.ceil(links.total / links.perPage);
    const currentPage = links.current;

    const getVisiblePages = () => {
        const pages = [];

        // Always include the first page
        pages.push(1);

        // Add ellipsis if there’s a gap after the first page
        if (currentPage > 4) {
            pages.push('...');
        }

        // Show two pages before, current page, and two pages after
        for (let i = currentPage - 2; i <= currentPage + 2; i++) {
            if (i > 1 && i < totalPages) {
                pages.push(i);
            }
        }

        // Add ellipsis if there’s a gap before the last page
        if (currentPage < totalPages - 3) {
            pages.push('...');
        }

        // Always include the last page
        if (totalPages > 1) {
            pages.push(totalPages);
        }

        return pages;
    };

    const visiblePages = getVisiblePages();

    const visitPage = (url) => {
        router.visit(url, { preserveScroll: true });
    };

    return (
        <nav
            aria-label="Pagination"
            className="flex justify-center items-center text-gray-600 lg:mt-0"
        >
            {/* Previous Button */}
            {links.prev ? (
                <button
                    onClick={() => visitPage(links.prev)}
                    className="p-2 mr-4 rounded hover:bg-gray-100"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </button>
            ) : (
                <span className="p-2 mr-4 text-gray-300">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                </span>
            )}

            {/* Page Numbers */}
            {visiblePages.map((page, index) =>
                page === '...' ? (
                    <span key={index} className="px-4 py-2 text-gray-600">
                        ...
                    </span>
                ) : (
                    <button
                        key={page}
                        onClick={() => visitPage(`${links.first}&page=${page}`)}
                        className={`px-4 py-2 rounded ${
                            currentPage === page
                                ? 'bg-gray-200 text-gray-900 font-medium'
                                : 'hover:bg-gray-100'
                        }`}
                    >
                        {page}
                    </button>
                )
            )}

            {/* Next Button */}
            {links.next ? (
                <button
                    onClick={() => visitPage(links.next)}
                    className="p-2 ml-4 rounded hover:bg-gray-100"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                        />
                    </svg>
                </button>
            ) : (
                <span className="p-2 ml-4 text-gray-300">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M9 5l7 7-7 7"
                        />
                    </svg>
                </span>
            )}
        </nav>
    );
};

export default PaginationComponent;
