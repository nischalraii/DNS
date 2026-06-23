<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CustomerAddressController extends Controller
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
            'type' => 'required|in:home,office,other',
        ]);

        return $validated;
    }
    //
    public function store(Request $request)
    {
        $validated = $this->validateData($request);
        $customer = Auth::guard('customer')->user();
        $addresses = $customer->addresses->toArray();

        $found = collect($addresses)->contains(function ($address) use ($validated) {
            return $address['type'] === $validated['type'];
        });
        if ($found) {
            return back()->with('error', 'Address of type ' . $validated['type'] . ' already exists');
        }

        $customer->addresses()->create($validated);

        return back()->with('success', 'New ' . $validated['type'] . ' address has been create successfully');
    }

    public function destroy(Request $request){
        $customer = Auth::guard('customer')->user();
        $address = $customer->addresses()->find($request->id);
        $address->delete();
        return back()->with('success', 'Address has been deleted successfully');
    }
}
