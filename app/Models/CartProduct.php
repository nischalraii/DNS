<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Str;

class CartProduct extends Model
{
    //
    protected $fillable = [
        'customer_id',
        'product_id',
        'quantity',
        'stock_id',
    ];


    public function product(){
        return $this->belongsTo(Product::class);
    }

    public function stock(){
        return $this->belongsTo(Stock::class);
    }

    public function order(){
        return $this->belongsTo(Order::class);
    }

    public static function addToCart($productKey, $colorId, $sizeId, $quantity)
    {
        $customer = Auth::guard('customer')->user();
        $product = Product::findFromKey($productKey);
        $stock = $product->stockData->where('color_id', $colorId)->where('size_id', $sizeId)->first();
        if (!$stock) {
            return [
                'status' => 'error',
                'message' => 'Product not available in this color and size',
            ];
        }

        if ($customer) {
            CartProduct::create([
                'customer_id' => $customer->id,
                'quantity' => $quantity,
                'stock_id' => $stock->id,
            ]);
            // $stock -= $request->quantity;

        } else {
            $cart = Session::get('cart', []);
            $found = array_filter($cart, function ($item) use ($stock) {
                return $item['stock_id'] === $stock->id;
            });
            if ($found) {
                return [
                    'status' => 'error',
                    'message' => 'Product already exists in cart',
                ];
            } else {
                $cart[] = [
                    'key' => Str::random(8),
                    'stock_id' => $stock->id,
                    'quantity' => $quantity,
                ];
                Session::put('cart', $cart);
            }
        }

        return [
            'status' => 'success',
            'message' => 'Product added to cart successfully',
        ];
    }

    public static function updateCart($key, $quantity)
    {
        $customer = Auth::guard('customer')->user();

        if ($customer) {
            // Update cart product for authenticated user
            $cartProduct = CartProduct::find($key);

            if (!$cartProduct) {
                return [
                    'status' => 'error',
                    'message' => 'Product not found in cart',
                ];
            }
            $stock = Stock::find($cartProduct->stock_id)->stock;
            
            if ($stock < $quantity){
                return [
                    'status' => 'error',
                    'message' => 'Insufficent Stock',
                ];
            }

            $cartProduct->quantity = $quantity;
            $cartProduct->save();
        } else {
            // Update cart for guest user using session
            $cart = Session::get('cart', []);
            $updated = false;

            $newCart = collect($cart)->map(function ($item) use ($key, $quantity, &$updated) {
                if ($item['key'] === $key) {
                    $item['quantity'] = $quantity;
                    $updated = true;
                }
                return $item;
            })->toArray(); // Convert back to array after mapping

            if (!$updated) {
                return [
                    'status' => 'error',
                    'message' => 'Product not found in cart',
                ];
            }

            // Save the updated cart back to the session
            Session::put('cart', $newCart);
        }

        return [
            'status' => 'success',
            'message' => 'Product quantity updated successfully',
        ];
    }

    public static function deleteFromCart($key)
    {
        $customer = Auth::guard('customer')->user();
        if ($customer) {
            $cartProduct = CartProduct::find($key);
            if ($cartProduct) {
                $cartProduct->delete();
            } else {
                return [
                    'status' => 'error',
                    'message' => 'Product not found in cart',
                ];
            }
        } else {
            // Update cart for guest user using session
            $cart = Session::get('cart', []);
            $newCart = collect($cart)->filter(function ($item) use ($key) {
                return $item['key'] !== $key;
            })->toArray(); // Convert back to array after filtering
            if (count($cart) === count($newCart)) {
                return [
                    'status' => 'error',
                    'message' => 'Product not found in cart',
                ];
            }

            // Save the updated cart back to the session
            Session::put('cart', array_values($newCart));
        }
        return [
            'status' => 'success',
            'message' => 'Product deleted from cart successfully',
        ];
    }
}
