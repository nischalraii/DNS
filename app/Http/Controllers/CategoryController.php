<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Helpers\LinksHandler;
use App\Helpers\ToggleHandler;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Illuminate\Support\Str;

class CategoryController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:create_category', only: ['create', 'store']),
            new Middleware('permission:edit_category', only: ['edit', 'update']),
            new Middleware('permission:delete_category', only: ['destroy']),
        ];
    }


    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $categories = Category::paginate(10)->through(function($category){
            return [
                'key' => $category->key,
                'name' => $category->name,
                'image' => $category->image,
                'status' =>$category->status,
                'sub_category_count' => count($category->subCategories)
            ];
        });

        return Inertia::render('backend/Pages/Category/Index', [
            'categories' => $categories->items(),
            'links' => LinksHandler::getLinks($categories),
            'can' => [
                'create' => $request->user()->hasPermission('create_category'),
                'edit' => $request->user()->hasPermission('edit_category'),
                'delete' => $request->user()->hasPermission('delete_category'),
            ]
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //

        return Inertia::render('backend/Pages/Category/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpg,png,jpeg,gif,webp|max:2048',
        ]);

        $slug = Str::slug($validated['name']);

        if ($request->hasFile('image')) {
            // Handle image upload
            $imageName = ImageHandler::upload($request->file('image'));
        };

        // Create a new category with the validated data and image path
        $category = Category::create([
            'name' => $validated['name'],
            'slug' => $slug,
            'image' => $imageName ?? null,
            'status' => 0,
        ]);

        return to_route('categories.index')->with('success', 'Category created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($key)
    {
        //
        $category = Category::findFromKey($key);
        return Inertia::render('backend/Pages/Category/Edit', [
            'category' => $category,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $key)
    {
        $category = Category::findFromKey($key);

        $request->validate([
            'name' => 'required|string|max:255',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        // Update category attributes
        $category->name = $request->name;

        // Handle image upload
        if ($request->hasFile('image')) {
            $imageName = ImageHandler::update($category->image,$request->file('image'));

            $category->image = $imageName;
        }

        // Save the updated category
        $category->save();

        return redirect()->route('categories.index')->with('success', 'Category updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($key)
    {
        $category = Category::where('key', $key)->first();

        ImageHandler::delete($category->image); // Delete image
        $category->delete();

        return to_route('categories.index')->with('success', 'Category deleted successfully.');
    }

    public function updateStatus(Request $request, $key)
    {
        $category = Category::findFromKey($key);
        ToggleHandler::toggleStatus($category, $request->status);
        // return to_route('categories.index')->with('success', 'Category status updated successfully.');
    }
}
