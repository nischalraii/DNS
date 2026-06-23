<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Wishlist;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WishlistController extends Controller
{
    //
    public function index()
    {

        $wishlistProducts = Wishlist::getWishlistProducts();

        return Inertia::render('frontend/Pages/Wishlist', [
            'wishlist' => $wishlistProducts,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'key' => 'required|string|exists:products,key'
        ]);

        $result = Wishlist::addToWishlist($request->key);

        return back()->with($result['type'], $result['message']);
    }

    public function destroy(Request $request)
    {
        $request->validate([
            'key' => 'required|string|exists:products,key'
        ]);
        $result = Wishlist::removeFromWishlist($request->key);
        return back()->with($result['type'], $result['message']);
    }
}
