<?php

namespace App\Http\Controllers;

use App\Models\SubCategory;
use Illuminate\Http\Request;
use Inertia\Inertia;

use App\Http\Controllers\Controller;  // Add this at the top of your controller
use App\Models\Category;
use App\Models\MenuItem;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class MenuItemController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            // new Middleware('permission:create_menu', only: ['create', 'store']),
            // new Middleware('permission:edit_menu', only: ['edit', 'update']),
            // new Middleware('permission:delete_menu', only: ['destroy']),
        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $searchTerm = $request->input("search");
        // Query categories based on the search term
        $menus = MenuItem::when($searchTerm, function ($query, $searchTerm) {
            return $query->where('name', 'like', '%' . $searchTerm . '%');
        })->with('parent:id,name')->get();

        // Define user permissions
        $can = [
            'create' => $request->user()->hasPermission('create_menu'),
            'edit' => $request->user()->hasPermission('edit_menu'),
            'delete' => $request->user()->hasPermission('delete_menu'),
        ];

        // Return the menus data and permissions to the Inertia view
        return inertia('backend/Pages/MenuItem/Index', [
            'searchTerm' => $searchTerm,
            'menusData' => $menus->toArray(),
            'sub_categories' => SubCategory::all()->toArray(),
            'categories' => Category::all()->toArray(),
            'can' => $can,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        $menus = MenuItem::all();
        $categories = Category::all();
        $sub_categories = SubCategory::all();

        return Inertia::render('backend/Pages/MenuItem/Create', [
            'menus' => $menus,
            'categories' => $categories,
            'sub_categories' => $sub_categories,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        // Validate the form data
        if ($request->type !== null) {
            $validatedData = $request->validate([
                'name' => 'required|string|max:255|unique:menu_items,name',
                'url' => 'required|string',
                'parent_id' => 'nullable|exists:menu_items,id',
                'order' => 'required|integer',
                'type' => 'required|in:link,category,sub_category',
            ]);
        } else {
            $validatedData = $request->validate([
                'name' => 'required|string|max:255|unique:menu_items,name',
                'url' => 'nullable|url',
                'parent_id' => 'nullable|exists:menu_items,id',
                'order' => 'nullable|integer',
                'type' => 'nullable|in:link,category,sub_category',
            ]);
        }

        // Create a new menu item using validated data
        MenuItem::create($validatedData);

        // Redirect with a success message
        return redirect()->route('menu-items.index')->with('success', 'Menu item created successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        //
        $menu = MenuItem::find($id);
        $menus = MenuItem::where('id', '!=', $menu->id)
            ->where('type', '=', 'category');

        $categories = Category::all();
        $sub_categories = SubCategory::all();

        return Inertia::render('backend/Pages/MenuItem/Edit', [
            'menu' => $menu,
            'menus' => $menus->get(),
            'categories' => $categories,
            'sub_categories' => $sub_categories,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $menu = MenuItem::find($id);
        if ($request->type !== null) {
            $validatedData = $request->validate([
                'name' => 'required|string|max:255|unique:menu_items,name,'.$menu->id,
                'url' => 'required|string',
                'parent_id' => 'nullable|exists:menu_items,id',
                'order' => 'required|integer',
                'type' => 'required|in:link,category,sub_category',
            ]);
        } else {
            // Validate the form data
            $validatedData = $request->validate([
                'name' => 'required|string|max:255|unique:menu_items,name',
                'url' => 'nullable|url',
                'parent_id' => 'nullable|exists:menu_items,id',
                'order' => 'nullable|integer',
                'type' => 'nullable|in:link,category,sub_category',
            ]);
        }

        
        // Update the menu item with validated data
        $menu->update($validatedData);

        // Redirect with a success message
        return back()->with('success', 'Menu item updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, $id)
    {
        // Find the menu by id
        $menu = MenuItem::find($id);
        $allDescendants = $menu->allDescendants();  // This will include children, grandchildren, etc.

        if (!$menu) {
            return back()->with('error', 'Menu item not found.');
        }
        foreach ($allDescendants as $desc) {
            $desc->delete();
        }
        // Delete the menu item
        $menu->delete();

        // Return a success message
        return redirect()->route('menu-items.index')->with('success', 'Menu item deleted successfully.');
    }

    public function updateOrder(Request $request, $id)
    {
        $request->validate([
            'order' => 'required | integer'
        ]);

        $menu = MenuItem::find($id);
        if (!$menu) {
            return redirect()->back()->with('error', 'No such menu item found');
        }

        $menu->update([
            'order' => $request->order,
        ]);
        return redirect()->back()->with('success', 'Menu item order updated successfully');
    }
}
