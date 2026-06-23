<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Helpers\ToggleHandler;
use App\Models\Slider;
use Illuminate\Http\Request;
use Inertia\Inertia;

use App\Http\Controllers\Controller;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

class SliderController extends Controller implements HasMiddleware
{

    public static function middleware()
    {
        return [
            new Middleware('permission:access_slider', only: ['index']),
            new Middleware('permission:create_slider', only: ['create', 'store']),
            new Middleware('permission:edit_slider', only: ['edit', 'update']),
            new Middleware('permission:delete_slider', only: ['destroy']),

        ];
    }

    public function index(Request $request)
    {
    
        $sliders = Slider::all();
        return Inertia::render('backend/Pages/Slider/Index', [
            'sliders' => $sliders,
            'can' => [
                'create' => $request->user()->hasPermission('create_slider'),
                'edit' => $request->user()->hasPermission('edit_slider'),
                'delete' => $request->user()->hasPermission('delete_slider'),
                'view' => $request->user()->hasPermission('view_slider'),
            ]
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        return Inertia::render('backend/Pages/Slider/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
        $validatedData = $request->validate([
            'title' => 'nullable|string|max:255', // Title is required, must be a string, and max length 255
            'subtitle' => 'nullable|string|max:255', // Title tag is required, must be a string, and max length 255
            'description' => 'nullable|string', // Description is required and must be a string
            'link' => 'nullable|string|max:255', // Button link is required, must be a valid URL
            'text_align' => 'nullable|in:left,right',
            'image' => 'nullable|image|mimes:jpg,png,jpeg,gif,webp|max:2048', // Image is required, must be a string (you may change this if you're storing files differently)
            'status' => 'required|boolean', // Status is required and must be a boolean
        ]);
        if ($request->hasFile('image')) {
            $validatedData['image'] = ImageHandler::upload($request->file('image'));
        }

        // Create a new slider using mass assignment
        Slider::create($validatedData);


        // Redirect to the sliders index page with a success message
        return to_route('sliders.index')->with('success', 'Slider created successfully!');
    }

    /**
     * Display the specified resource.
     */
    public function show(Slider $slider)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        //
        $slider = Slider::find($id);
        return Inertia::render('backend/Pages/Slider/Edit', [
            'slider' => $slider,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $validatedData = $request->validate([
            'title' => 'nullable|string|max:255', // Title is required, must be a string, and max length 255
            'subtitle' => 'nullable|string|max:255', 
            'description' => 'nullable|string', // Description is required and must be a string
            'link' => 'nullable|string|max:255', // Button link is required, must be a valid URL
            'image' => 'nullable|image|mimes:jpg,png,jpeg,gif,webp|max:2048', // Image is required, must be a string (you may change this if you're storing files differently)
            'text_align' => 'nullable|in:left,right', // Image is required, must be a string (you may change this if you're storing files differently)
            'status' => 'required|boolean', // Status is required and must be a boolean
        ]);

        $slider = Slider::findOrFail($id);

        // Handle the image upload
        if ($request->hasFile('image')) {
            if ($slider->image) {
                ImageHandler::delete($slider->image);
            }
            $validatedData['image'] = ImageHandler::upload($request->file('image'));
        } else {
            $validatedData['image'] = $slider->image;
        }

        $slider->update($validatedData);

        // Redirect or respond accordingly
        return to_route('sliders.index')->with('success', 'Slider updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        // Find the slider by ID
        $slider = Slider::findOrFail($id);

        // Delete the image associated with the slider, if it exists
        if ($slider->image) {
            ImageHandler::delete($slider->image);
        }

        // Delete the slider record from the database
        $slider->delete();

        // Redirect or respond accordingly
        return redirect()->route('sliders.index')->with('success', 'Slider deleted successfully.');
    }

    public function updateStatus(Request $request, $id)
    {
        $slider = Slider::find($id);
        if (!$slider) {
            return redirect()->back()->with('error', 'Banner not Found!');
        } else {
            ToggleHandler::toggleStatus($slider, $request->status);
        }
    }
}
