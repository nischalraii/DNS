<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

use function PHPUnit\Framework\isArray;

class CustomerController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Customer $customer)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Customer $customer)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function updateDetails(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required',
            'phone_number' => 'required|numeric|digits:10',
            'image' => 'array',
            'image.*' => 'nullable|image|mimes:png,jpg,jpeg,webp'
        ]);
        $customer = Auth::guard('customer')->user();
        if (!empty($request->image[0])) {
            if ($customer->image) {
                ImageHandler::delete($customer->image);
            }
            $imageName = ImageHandler::upload($request->image[0]);
            $validated['image'] = $imageName;
        }
        $customer->update([
            'full_name' => $validated['full_name'],
            'phone_number' => $validated['phone_number'],
            'image' => is_array($validated['image']) ? ($request->removed? null :$customer->image) : $validated['image'],
        ]);

        return redirect(route('userInfo'))->with('success', 'Customer details updated successfully');
    }

    public function updateLoginDetails(Request $request)
    {
        $validated = $request->validate([
            'email' => 'required|email',
            'password_old' => 'required',
            'password_new' => 'required',
        ]);
        $customer = Auth::guard('customer')->user();
        if (Hash::check($validated['password_old'], $customer->password)) {
            $customer->update([
                'email' => $validated['email'],
                'password' => bcrypt($validated['password_new']),
            ]);
        } else {
            return back()->with('error', 'Old password is incorrect');
        }


        return redirect(route('myAccount'))->with('success', 'Login details updated successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Customer $customer)
    {
        //
    }
}
