<?php

namespace App\Http\Controllers;

use App\Models\CartProduct;
use App\Models\Customer;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CartProductController extends Controller
{
    //
    public function index()
    {
        // Session::put('cart',[]);
        $cartProducts = Customer::getCartProducts();

        return Inertia::render('frontend/Pages/Cart', [
            'cart' => $cartProducts,
        ]);
    }

    public function store(Request $request)
    {
        $productKey = $request->key;
        $colorId = $request->color['id']??null;
        $sizeId = $request->size['id']??null;
        $quantity = $request->quantity;

        $product = Product::findFromKey($productKey);
        $stockLeft = $product->stockLeft($colorId,$sizeId);

        if($stockLeft<$quantity){
            return back()->with('error','Insufficient Stock');
        }

        $result = CartProduct::addToCart($productKey, $colorId, $sizeId, $quantity);

        return to_route('cart')->with($result['status'], $result['message']);
    }

    public function update(Request $request)
    {
        $key = $request->key;
        $quantity = $request->quantity;

        $result = CartProduct::updateCart($key, $quantity);

        return back()->with($result['status'],$result['message']);
    }

    public function destroy(Request $request)
    {
        $key = $request->key;
        $result = CartProduct::deleteFromCart($key);
        return to_route('cart')->with($result['status'], $result['message']);
    }
}
