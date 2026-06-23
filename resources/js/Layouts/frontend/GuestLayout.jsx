// Layout.js
import React from "react";
import { CartProvider } from "@/Pages/frontend/Context/CartContext";
import Navbar from "@/Layouts/frontend/Navbar";
import Footer from "@/Layouts/frontend/Footer";
import { WishlistProvider } from "@/Pages/frontend/Context/WishlistContext";
import { Toaster } from "react-hot-toast";
import { useFlashMessage } from "@/Components/HandleToast";
import { usePage } from "@inertiajs/react";

const GuestLayout = ({ children }) => {
    
    const flash = usePage().props?.flash

    useFlashMessage(flash);
    return (
        <>
            <Toaster position="top-right"/>
            <WishlistProvider>
                <CartProvider>
                    <div className="layout">
                        <Navbar />
                        {children}
                        <Footer />
                    </div>
                </CartProvider>
            </WishlistProvider>
        </>
    );
};

export default GuestLayout;
