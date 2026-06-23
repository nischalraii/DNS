<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Models\AboutUs;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;

class AboutUsController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:access_about_us', only: ['index']),
            new Middleware('permission:edit_about_us', only: ['update']),
        ];
    }

    
    public function index()
    {
        //
        $aboutUs = AboutUs::first();
        $first = $aboutUs->first;
        $second = $aboutUs->second;
        $third = $aboutUs->third;
        return Inertia::render('backend/Pages/AboutUs/Index', [
            'dbFirst' => $first,
            'dbSecond' => $second,
            'dbThird' => $third,
        ]);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $section)
    {
        //
        if ($section === "first") {
            $this->updateFirst($request);
        } else if ($section === "second") {
            $this->updateSecond($request);
        }else if($section==="third"){
            $this->updateThird($request);
        }
    }

    private function updateFirst($request)
    {
        $validated = $request->validate([
            'title' => 'required',
            'description' => 'required',
            'image' => 'nullable|mimes:jpg,jpeg,png,webp,svg',
        ]);

        $about_us = AboutUs::first();
        if ($request->hasFile('image')) {
            $first = json_decode($about_us->first,true);
            if (isset($first['image'])) {
                ImageHandler::delete($first['image']);
            }
            $imageName = ImageHandler::upload($request->image);
            $validated['image'] = $imageName;
        }else{
            $validated['image'] = $about_us->first['image'];
        }
        

        $about_us->update([
            'first' => json_encode($validated),
        ]);
        
        return back()->with('success','About section updated successfully.');
    }
    
    private function updateSecond($request)
    {
        $validated = $request->validate([
            'title' => 'required',
            'description' => 'required',
            'image' => 'nullable|mimes:jpg,jpeg,png,webp,svg',
        ]);
        $about_us = AboutUs::first();
        if ($request->hasFile('image')) {
            $second = json_decode($about_us->second,true);
            if (isset($second['image'])) {
                ImageHandler::delete($second['image']);
            }
            $imageName = ImageHandler::upload($request->image);
            $validated['image']=$imageName;
        }else{
            $validated['image']=$about_us->second['image'];
        }

        $about_us->update([
            'second' => json_encode($validated),
        ]);
        return back()->with('success','About section updated successfully.');

    }

    private function updateThird(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required',
            'description' => 'required',
            'children.*.title' => 'nullable|string',
            'children.*.description' => 'nullable|string',
            'children.*.icon' => 'nullable|string',
        ]);

        $about_us = AboutUs::first();
        $about_us->update([
            'third' => json_encode($validated),
        ]);
        return back()->with('success','About section updated successfully.');

    }
}
