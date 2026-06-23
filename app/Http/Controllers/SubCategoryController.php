<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Helpers\LinksHandler;
use App\Helpers\ToggleHandler;
use App\Models\Category;
use App\Models\SubCategory;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Illuminate\Support\Str;

class SubCategoryController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:create_sub_category', only: ['create', 'store']),
            new Middleware('permission:edit_sub_category', only: ['edit', 'update']),
            new Middleware('permission:delete_sub_category', only: ['destroy']),
        ];
    }


    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $sub_categories = SubCategory::select(['key','name','status','image','category_id'])->with('category:id,name')->paginate(10);

        return Inertia::render('backend/Pages/SubCategory/Index', [
            'sub_categories' => $sub_categories->items(),
            'links' => LinksHandler::getLinks($sub_categories),
            'can' => [
                'create' => $request->user()->hasPermission('create_sub_category'),
                'edit' => $request->user()->hasPermission('edit_sub_category'),
                'delete' => $request->user()->hasPermission('delete_sub_category'),
            ]
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        $categories = Category::select(['key', 'name'])->get();

        return Inertia::render('backend/Pages/SubCategory/Create', [
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category_key' => 'required|exists:categories,key',
            'image' => 'nullable|image|mimes:jpg,png,jpeg,gif,webp|max:2048',
        ]);

        $slug = Str::slug($validated['name']);

        $category = Category::findFromKey($request->category_key);

        if ($request->hasFile('image')) {
            // Handle image upload
            $imageName = ImageHandler::upload($request->file('image'));
        };

        // Create a new sub_category with the validated data and image path
        SubCategory::create([
            'name' => $validated['name'],
            'slug' => $slug,
            'category_id' => $category->id,
            'image' => $imageName ?? null,
            'status' => 0,
        ]);

        return to_route('sub_categories.index')->with('success', 'SubCategory created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($key)
    {
        //
        $sub_category = SubCategory::findFromKey($key);
        $category_key = $sub_category->category->key;
        $categories = Category::select(['key', 'name'])->get();
        return Inertia::render('backend/Pages/SubCategory/Edit', [
            'sub_category' => $sub_category,
            'category_key' => $category_key,
            'categories' => $categories,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $key)
    {
        
        $sub_category = SubCategory::findFromKey($key);

        $request->validate([
            'name' => 'required|string|max:255',
            'category_key' => 'required|exists:categories,key',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ]);

        // Update sub_category attributes
        $sub_category->name = $request->name;

        $sub_category->category_id = Category::findFromKey($request->category_key)->id;

        // Handle image upload
        if ($request->hasFile('image')) {
            $imageName = ImageHandler::update($sub_category->image, $request->file('image'));

            $sub_category->image = $imageName;
        }

        // Save the updated sub_category
        $sub_category->save();

        return redirect()->route('sub_categories.index')->with('success', 'SubCategory updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($key)
    {
        $sub_category = SubCategory::where('key', $key)->first();

        ImageHandler::delete($sub_category->image); // Delete image
        $sub_category->delete();

        return to_route('sub_categories.index')->with('success', 'SubCategory deleted successfully.');
    }

    public function updateStatus(Request $request, $key)
    {
        $sub_category = SubCategory::findFromKey($key);
        ToggleHandler::toggleStatus($sub_category, $request->status);
        // return to_route('sub_categories.index')->with('success', 'SubCategory status updated successfully.');
    }
}
