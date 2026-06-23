<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Models\Banner;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;

class BannerController extends Controller implements HasMiddleware
{
    //
    public static function middleware(): array
    {
        return [
            new Middleware('permission:edit_advertisement_banner', only: ['index', 'store']),
        ];
    }
    private function advertisementValidateData($data)
    {

        // Define base validation rules
        $rules = [
            'tag' => 'nullable|string|max:255',
            'title' => 'nullable|string|max:255',
            'subtitle' => 'nullable|string|max:255',
            'link' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
        ];

        // Validate the data
        return $data->validate($rules);
    }

    private function promotionValidateDate($data)
    {
        $rules = [
            'tag' => 'nullable|string|max:255',
            'title' => 'nullable|string|max:255',
            'link' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:2048',
            'position' => 'required|in:first,second'
        ];

        return $data->validate($rules);
    }

    public function advertisementIndex(Request $request)
    {
        // Retrieve all advertisement banners from the database
        $advertisementBanners = Banner::where('type', 'advertisement')->first();


        // Pass the advertisement banners data to the view using Inertia
        return Inertia::render('backend/Pages/Banner/Advertisement', [
            'advertisementBanner' => $advertisementBanners,
            'can' => [
                'edit' => $request->user()->hasPermission('edit_advertisement_banner'),
            ]
        ]);
    }

    public function advertisementStore(Request $request)
    {
        // Validate the incoming request data
        $validatedData = $this->advertisementValidateData($request);


        $banner = Banner::find(1);

        if ($request->hasFile('image')) {
            if ($banner) {

                if ($banner->image) {
                    ImageHandler::delete($banner->image);
                }
            }

            $imageName = ImageHandler::upload($request->file('image'));
            $validatedData['image'] = $imageName;
        } else {
            $validatedData['image'] = $banner->image;
        }

        Banner::updateOrCreate([
            'id' => 1,
        ], $validatedData);

        return redirect()->route('advertisement_banners.index')
            ->with("success", "Advertisement banner updated successfully.");
    }

    public function promotionIndex()
    {
        $promotions = Banner::getPromotionBanner()->get();

        return Inertia::render('backend/Pages/Banner/Promotion', [
            'promotions' => $promotions,
        ]);
    }

    public function promotionStore(Request $request)
    {
        $validatedData = $this->promotionValidateDate($request);

        $bannerId = $request->position === "first" ? 2 : ($request->position === "second" ? 3 : null);

        if (!$bannerId) {
            return redirect()->route('promotion_banners.index')->withErrors('Invalid position provided.');
        }

        $banner = Banner::find($bannerId);

        $newValidatedData = $this->uploadImage($banner, $validatedData, $request);

        Banner::updateOrCreate(
            ['id' => $bannerId],
            $newValidatedData
        );

        return redirect()->route('promotion_banners.index')->with('success', 'Promotion banner updated successfully!');
    }
    private function uploadImage($banner, $validatedData, $request)
    {
        if ($request->hasFile('image')) {
            if ($banner && $banner->image) {
                ImageHandler::delete($banner->image);
            }

            $imageName = ImageHandler::upload($request->file('image'));
            $validatedData['image'] = $imageName;
        } else {
            $validatedData['image'] = $banner->image ?? null;
        }

        // Remove the 'position' key if it exists
        unset($validatedData['position']);

        // Add the 'type' key with the value 'promotion'
        $validatedData['type'] = 'promotion';

        return $validatedData;
    }
}
