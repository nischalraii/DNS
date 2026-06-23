<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;

class Wishlist extends Model
{
    //
    protected $fillable = [
        'customer_id',
        'product_id',
    ];

    protected $hidden = [
        'created_at',
        'updated_at',
        'id',
    ];

    public static function getCount()
    {
        $customer = Auth::guard('customer')->user();

        $wishlists = $customer ? Wishlist::where('customer_id', $customer->id)->get() : Session::get('wishlist', []);

        return count($wishlists);
    }

    public function product()
    {
        return $this->belongsTo(Product::class, 'product_id', 'id');
    }

    public static function getWishlistProducts()
    {
        $customer = Auth::guard('customer')->user();

        if ($customer) {

            //For resgistered users
            $wishlistItems = Wishlist::where('customer_id', $customer->id)->with('product')->get();

            $products = [];

            foreach ($wishlistItems as $index => $item) {
                // Get the product details from the wishlist item
                $product = $item->product;

                // Build an array with the product and its images
                $products[$index] = [
                    'product' => $product,
                    'images'  => $product->getImages(), // Assuming `getImages()` is a method in the Wishlist model
                ];
            }
        } else {

            //For unregistered users
            $wishlistItems = Session::get('wishlist', []);
            $products = [];
            foreach ($wishlistItems as $index => $item) {
                // Get the product details from the wishlist item
                $product = Product::findFromKey($item);
                // Build an array with the product and its images
                $products[$index] = [
                    'product' => $product,
                    'images'  => $product->getImages(), // Assuming `getImages()` is a
                ];
            }
        }
        return $products;
    }

    public static function addToWishlist($productKey)
    {
        $customer = Auth::guard('customer')->user();

        $product = Product::findFromKey($productKey);

        if ($customer) {
            $present = Wishlist::where('customer_id', $customer->id)->where('product_id', $product->id)->first();
            if ($present) {
                return [
                    'type' => 'error',
                    'message' => 'Product already in wishlist',
                ];
            }

            Wishlist::create([
                'customer_id' => $customer->id,
                'product_id' => $product->id,
            ]);
        } else {
            $wishlist = Session::get('wishlist', []);
            if (in_array($productKey, $wishlist)) {
                return [
                    'type' => 'error',
                    'message' => 'Product already in wishlist',
                ];
            }
            $wishlist[] = $productKey;
            Session::put('wishlist', $wishlist);
        }

        return [
            'type' => 'success',
            'message' => 'Product added to wishlist',
        ];
    }

    public static function removeFromWishlist($productKey)
    {
        $customer = Auth::guard('customer')->user();
        $product = Product::findFromKey($productKey);

        if ($customer) {

            $wishlist = Wishlist::where('customer_id', $customer->id)->where('product_id', $product->id)->first();
            if ($wishlist) {
                $wishlist->delete();
                return [
                    'type' => 'success',
                    'message' => 'Product removed from wishlist',
                ];
            } else {
                return [
                    'type' => 'error',
                    'message' => 'Product not found in wishlist',
                ];
            }
        } else {
            $wishlist = Session::get('wishlist', []);
            try {
                if (!in_array($productKey, $wishlist)) {
                    return [
                        'type' => 'error',
                        'message' => 'Product not found in wishlist',
                    ];
                }

                $updated = array_filter($wishlist, function ($item) use ($productKey): bool {
                    return $item !== $productKey;
                });


                Session::put('wishlist', $updated);
                return [
                    'type' => 'success',
                    'message' => 'Product removed from wishlist',
                ];
            } catch (\Exception $e) {
                return [
                    'type' => 'error',
                    'message' => 'Product not found in wishlist',
                ];
            }
        }
    }
}
