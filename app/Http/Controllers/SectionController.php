<?php

namespace App\Http\Controllers;

use App\Helpers\LinksHandler;
use App\Http\Controllers\Controller;  // Add this at the top of your controller
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

use App\Helpers\ToggleHandler;
use App\Models\Product;
use App\Models\Section;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SectionController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:access_section', only: ['index']),
            new Middleware('permission:create_section', only: ['create', 'store']),
            new Middleware('permission:edit_section', only: ['edit', 'update', 'updateStatus']),
            new Middleware('permission:delete_section', only: ['destroy']),
        ];
    }
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $sections = Section::with('products')->paginate(10);

        return Inertia::render('backend/Pages/Section/Index', [
            'sections' => $sections->items(),
            'can' => [
                'create' => $request->user()->hasPermission('create_section'),
                'edit' => $request->user()->hasPermission('edit_section'),
                'delete' => $request->user()->hasPermission('delete_section'),
            ]
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        return Inertia::render('backend/Pages/Section/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $request->validate([
            'title' => 'required',
        ]);

        Section::create([
            'title' => $request->title,
            'status' => 0,
        ]);
        return redirect()->route('sections.index');
    }

    /**
     * Display the specified resource.
     */
    // public function show(Section $section)
    // {
    //     //
    // }

    /**
     * Show the form for editing the specified resource.
     */
    // public function edit($id)
    // {
    //     //
    //     $allProducts = Product::where('status','active')->paginate(8);
    //     $productData = $allProducts->map(function ($prod) {
    //         $images = $prod->getImagesFromVariantValues();

    //         $images ? $image = $images : $image[0] = null;

    //         return [
    //             'key' => $prod->key,
    //             'name' => $prod->name,
    //             'price' => $prod->price,
    //             'image' => $image,
    //             'category' => $prod->category->name??null,
    //         ];
    //     });

    //     $links = LinksHandler::getLinks($allProducts);

    //     // If the request expects JSON (like an AJAX request), return JSON
    //     if (request()->expectsJson()) {
    //         return response()->json([
    //             'allProducts' => $productData,
    //             'links' => $links,
    //         ]);
    //     }

    //     $section = Section::with('products')->find($id);

    //     if (!$section) {
    //         return response()->json(['message' => 'Section not found'], 404);
    //     }

    //     $mappedProducts = $section->products->where('status','active')->map(function ($product) {
    //         return [
    //             'key' => $product->key,
    //             'name' => $product->name,
    //             'image' => $product->getImagesFromVariantValues(),
    //             'category' => $product->category->name??null,
    //         ];
    //     });



    //     return Inertia::render('Section/Edit', [
    //         'section' => fn() =>[
    //             'id' => $section->id,
    //             'title' => $section->title,
    //             'status' => $section->status,
    //             'products' => $mappedProducts,
    //         ],
    //         'allProducts' => $productData,
    //         'links' => $links,
    //     ]);
    // }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        // Validate the request
        $validatedData = $request->validate([
            'title' => 'required|string|max:255',
            'products' => 'nullable|array',
            'products.*' => 'string|exists:products,key'
        ]);

        $section = Section::find($id);

        // Initialize an array to hold the product IDs
        $productIds = [];

        // Retrieve product IDs based on the provided keys
        if (!empty($validatedData['products'])) {
            foreach ($validatedData['products'] as $key) {
                $product = Product::where('key', $key)->first();
                if ($product) {
                    $productIds[] = $product->id; // Store the product ID
                }
            }
        }

        // Find the section

        if (!$section) {
            return response()->json(['message' => 'Section not found'], 404);
        }

        // Update the section
        $section->update([
            'title' => $validatedData['title'],
        ]);

        // Sync the products using their IDs
        $section->products()->sync($productIds);

        return to_route('sections.index')->with('success','Section updated successfully!');
    }



    public function updateStatus(Request $request, $id)
    {
        // Validate the request
        $request->validate([
            'status' => 'required|boolean', // Ensure status is required and a boolean
        ]);

        // Find the section
        $section = Section::find($id);

        if (!$section) {
            return response()->json(['message' => 'Section not found'], 404); // Handle case where section is not found
        }

        if ($section->id === 1 || $section->id === 2) {
            // return to_route('categories.index')->with('error', 'Cannot delete New Arrivals section');
            return redirect()->back()->with('error', 'You cannot change status of this section');
        }

        // Update the section status
        return ToggleHandler::toggleStatus($section, $request->status, 5);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        // Find the section by ID
        $section = Section::find($id);

        // Check if the section exists
        if (!$section) {
            return back()->with('message', 'Section not found');
        }

        if ($section->id === 1 || $section->id === 2) {
            // return to_route('categories.index')->with('error', 'Cannot delete New Arrivals section');
            return redirect()->back()->with('error', 'You cannot delete this section');
        }

        // Delete the section (this will also delete related section_products)
        $section->delete();

        return to_route('sections.index');
    }
}
