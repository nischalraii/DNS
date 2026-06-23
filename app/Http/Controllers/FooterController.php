<?php

namespace App\Http\Controllers;

use App\Models\Footer;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;

class FooterController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:access_footer', only: ['index']),
            new Middleware('permission:edit_footer', only: ['update']),
        ];
    }
    
    public function index()
    {
        //
        $footer = Footer::first();
        $social_links = $footer->social_links;
        $first = $footer->first;
        $second = $footer->second;
        return Inertia::render('backend/Pages/Footer/Index', [
            'first' => $first,
            'second' => $second,
            'social_links' => $social_links,
        ]);
    }

  
    public function update(Request $request)
    {
        //
        if ($request->type === "social_links") {
            $this->updateSocialLinks($request);
        } else if (
            $request->type === "first"
        ) {
            $this->updateFirst($request);
        } else if(
            $request->type === "second"
        ){
            $this->updateSecond($request);
        }
    }

    private function updateSocialLinks($request)
    {
        $footer = Footer::first();

        $validated = $request->validate([
            'facebook' => 'nullable|url',
            'instagram' => 'nullable|url',
            'twitter' => 'nullable|url',
        ]);

        $footer->update([
            'social_links' => $validated,
        ]);

        return back()->with('success', 'Social Links updated successfully');
    }

    private function updateFirst($request)
    {
        $footer = Footer::first();
        $validated = $request->validate([
            'title' => 'required',
            'children.*.title' => 'required|string',
            'children.*.link' => 'required|url',
        ],[
            'children.*.title.required' => 'Please enter the title of the child item',
            'children.*.link.required' => 'Please enter the link of the child item',
            'children.*.link.url' => 'Link of the child item must be valid url',
        ]);
        $footer->update([
            'first' => $validated,
        ]);
        return back()->with('success', 'Footer Section updated successfully');
    }

    private function updateSecond($request)
    {
        $footer = Footer::first();
        $validated = $request->validate([
            'title' => 'required',
            'children.*.title' => 'required|string',
            'children.*.link' => 'required|url',
        ],[
            'children.*.title.required' => 'Please enter the title of the child item',
            'children.*.link.required' => 'Please enter the link of the child item',
            'children.*.link.url' => 'Link of the child item must be valid url',
        ]);
        $footer->update([
            'second' => $validated,
        ]);
        return back()->with('success', 'Footer Section updated successfully');
    }
}
