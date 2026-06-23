<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;

class ShippingAndBillingController extends Controller
{

    private function validateData($request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string',
            'country' => 'required|string',
            'state' => 'required|string',
            'city' => 'required|string',
            'address' => 'required|string',
            'zip_code' => 'required|integer|digits:5',
            'phone_number' => 'required|numeric|digits:10',
            'type' => 'required|in:home,office,both',
        ]);

        return $validated;
    }

    //
    public function index()
    {
        $customer = Auth::guard('customer')->user();
        if (!$customer) {
            $selected = Session::get('addresses', []);
        }

        $cartItems = Customer::getCartProducts();
        $cartCount = count($cartItems);
        if ($cartCount < 1) {
            return redirect()->route('cart');
        }

        $addresses = $customer ? $customer->addresses : null;
        // $shipping = $customer->shipping;
        // $billing = $customer->billing;
        return Inertia::render('frontend/Pages/ShippingAndBilling', [
            'cartItems' => $cartItems,
            'cartCount' => $cartCount,
            'addresses' => $addresses,
            'selected' => $selected??null,
        ]);
    }

    public function store(Request $request)
    {
        $customer = Auth::guard('customer')->user();

        $validated = $this->validateData($request);

        if (!$customer) {
            Session::put('addresses', $validated);
        }
    }
}
