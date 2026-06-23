import { Link, router } from '@inertiajs/react';
import OrderTable from './Partials/OrderTable';
import PaginationComponent from '@/Components/PaginationComponent';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import AuthenticatedLayout from '@/Layouts/backend/AuthenticatedLayout';

export default function Index({ orders, can, show, search }) {
    const [selected, setSelected] = useState(show ?? null);
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [searchTerm, setSearchTerm] = useState(search ?? "");
    const [debounceTimer, setDebounceTimer] = useState(null);

    const handleButtonClick = (status) => {
        if (status !== selected) {
            setSelected(status);
        }
    };

    useEffect(() => {
        if (selected !== show) {
            if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
                toast.error('Start date cannot be later than end date.');
                return;
            }

            router.get(
                route('orders.index', {
                    show: selected ?? null,
                    search: searchTerm,
                    startDate,
                    endDate,
                }),
                {},
                {
                    preserveState: true,
                    replace: true,
                }
            );
        }
    }, [selected]); // Removed `show` dependency to prevent unnecessary re-triggers

    const handleSearch = (term) => {
        if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
            toast.error('Start date cannot be later than end date.');
            return;
        }

        if (debounceTimer) {
            clearTimeout(debounceTimer);
        }

        const timer = setTimeout(() => {
            router.get(
                route('orders.index'),
                { show: selected ?? null, search: term, startDate, endDate },
                {
                    preserveScroll: true,
                    preserveState: true,
                }
            );
        }, 1000);

        setDebounceTimer(timer);
    };

    const handleSearchTermChange = (e) => {
        setSearchTerm(e.target.value);
        handleSearch(e.target.value);
    };

    const handleDateSearch = (e) => {
        e.preventDefault();

        if (!startDate || !endDate) {
            toast.error('Both start date and end date are required.');
            return;
        }

        if (new Date(startDate) > new Date(endDate)) {
            toast.error('Start date cannot be later than end date.');
            return;
        }

        router.get(
            route('orders.index'),
            { show: selected ?? null, search: searchTerm, startDate, endDate },
            {
                preserveScroll: true,
                preserveState: true,
            }
        );
    };

    return (
        <AuthenticatedLayout>
            <div className="d-md-flex align-items-center justify-content-between mb-4">
                <div>
                    <ol className="breadcrumb fs-sm mb-1">
                        <li className="breadcrumb-item active">
                            <Link href={route('admin.dashboard')} className="text-primary">
                                Home
                            </Link>
                        </li>
                        <li className="breadcrumb-item active">Order</li>
                    </ol>
                    <h4 className="main-title mb-0">Order Management</h4>
                    <p className="text-secondary mt-3 w-70 msg-bubble">
                        With Order management, users can manage all incoming orders. Users can get detailed insights on
                        Order Status, Payment Information, Shipping Information & Order History.
                    </p>
                </div>
            </div>

            <div>
                <div className="mb-3">
                    <h5 className="fs-5 text-black mb-2">Order List</h5>
                    <span>Get all the order data from the list below.</span>
                </div>

                <div className="w-full mt-8 mb-4">
                    <div className="flex w-full justify-between">
                        <div className="flex w-full text-xs overflow-hidden gap-5 md:gap-12 md:text-sm">
                            {['All Orders', 'Pending', 'In Transit', 'Delivered', 'Returned', 'Cancelled'].map(
                                (status, index) => {
                                    const key = status === 'All Orders' ? null : status;
                                    return (
                                        <button
                                            key={index}
                                            className={`${
                                                selected === key
                                                    ? 'border-b-2 border-[#0D4C90] font-medium text-[#0D4C90]'
                                                    : ''
                                            }`}
                                            onClick={() => handleButtonClick(key)}
                                        >
                                            {status}
                                        </button>
                                    );
                                }
                            )}
                        </div>
                    </div>
                </div>

                <div className="md:flex w-full items-center justify-between my-3">
                    <div>
                        <h1 className="mb-2 text-sm font-semibold text-gray-700">Search</h1>
                        <div className="flex items-center bg-white border-gray-300 rounded-lg w-72">
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={handleSearchTermChange}
                                placeholder="Search"
                                className="w-100 border bg-white border-gray-300 focus:outline rounded-lg px-4 py-2 text-sm"
                            />
                        </div>
                    </div>

                    <div className="border border-1 flex gap-6 p-3 rounded">
                        <div>
                            <h1 className="mb-2 text-xs font-semibold text-gray-700">Date From*</h1>
                            <input
                                type="date"
                                value={startDate || ''}
                                onChange={(e) => setStartDate(e.target.value)}
                                className="w-100 border bg-white border-gray-300 focus:outline rounded-lg px-4 py-2 text-sm"
                            />
                        </div>
                        <div>
                            <h1 className="mb-2 text-xs font-semibold text-gray-700">Date To*</h1>
                            <input
                                type="date"
                                value={endDate || ''}
                                onChange={(e) => setEndDate(e.target.value)}
                                className="w-full border bg-white border-gray-300 focus:outline-none rounded-lg px-4 py-2 text-sm"
                            />
                        </div>
                        <div className="my-auto">
                            <button className="btn btn-outline-primary" onClick={handleDateSearch}>
                                <i className="ri-search-line" style={{ verticalAlign: 'middle' }} />
                            </button>
                        </div>
                    </div>
                </div>

                <OrderTable orders={orders.data} can={can} />
                <PaginationComponent links={orders.links} />
            </div>
        </AuthenticatedLayout>
    );
}
