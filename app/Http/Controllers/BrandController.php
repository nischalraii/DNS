<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Helpers\LinksHandler;
use App\Http\Controllers\Controller;  // Add this at the top of your controller
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use App\Helpers\ToggleHandler;
use App\Models\Brand;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Str;

class BrandController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:create_brand', only: ['create','store']),
            new Middleware('permission:edit_brand', only: ['edit','update','updateStatus']),
            new Middleware('permission:delete_brand', only: ['destroy']),
        ];
    }

    //
    public function index(Request $request)
    {
        // Retrieve all brands and convert them to an array
        $brands = Brand::paginate(10);
        
        // Pass the brands to the Inertia view
        return Inertia::render('backend/Pages/Brand/Index', [
            'brands' => $brands->items(),
            'links' => LinksHandler::getLinks($brands),
            'can' => [
                'create' => $request->user()->hasPermission('create_brand'),
                'edit' => $request->user()->hasPermission('edit_brand'),
                'delete' => $request->user()->hasPermission('delete_brand'),
            ]
        ]);
    }


    public function create()
    {
        return Inertia::render('backend/Pages/Brand/Create');
    }

    public function store(Request $request)
    {
        // Validate the incoming request
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpg,png,jpeg,gif,webp|max:2048', // Ensure image file is valid
        ]);

        $slug = Str::slug($validated['name']);

        // Handle image upload and store in 'public/images/' directory
        if ($request->hasFile('image')) {
            $image = $request->file('image');

            // Define the filename with random string and extension
            $imageName = ImageHandler::upload($image);
        }


        // Create a new brand with the validated data and image path
        Brand::create([
            'name' => $validated['name'],
            'slug' => $slug,
            'image' => $imageName??null, // Store the path to the image
            'status' => 1,
        ]);

        // Redirect back to the brands index page with a success message
        return to_route('brands.index')->with('success','Brand created successfully!');
    }

    public function edit($key)
    {
        $brand = Brand::findFromKey($key);
        return Inertia::render('backend/Pages/Brand/Edit', [
            'brand' => $brand,
        ]);
    }

    public function update(Request $request, $key)
    {
        $brand = Brand::where('key', $key)->first();

        // Validate request
        $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        // Update brand attributes
        $brand->name = $request->name;

        // Handle image upload
        if ($request->hasFile('image')) {

            if ($brand->image) {
                // Delete the image from storage
                ImageHandler::delete($brand->image);
            }

            // Handle image upload and store in 'public/images/brand' directory
            $image = $request->file('image');

            $imageName = ImageHandler::upload($image);

            // Update brand with new image
            $brand->image = $imageName;
        }

        // Save the updated brand
        $brand->save();

        return redirect()->route('brands.index')->with('success', 'Brand updated successfully.');
    }


    public function destroy($key)
    {
        // Find the brand by ID
        $brand = Brand::where('key', $key)->first();

        if ($brand->image) {
            // Delete the image from storage
            $imagePath = public_path('images/' . $brand->image);
            if (file_exists($imagePath)) {
                unlink($imagePath); // Delete the file
            }
        }

        // Delete the brand
        $brand->delete();

        // Return a response (can be JSON for API or redirect for web)
        return to_route('brands.index');
    }

    public function updateStatus(Request $request,$key){
        $brand = Brand::findFromKey($key);
        ToggleHandler::toggleStatus($brand,$request->status);
    }
}
