<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Helpers\LinksHandler;
use App\Models\OrderItem;
use App\Models\Review;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class ReviewController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [];
    }

    public function index(Request $request)
    {
        $reviews = Review::getFormattedData()->paginate(10);
        return Inertia::render('backend/Pages/Review/Index', [
            'reviews' => $reviews->items(),
            'links' => LinksHandler::getLinks($reviews),
        ]);
    }

    //
    public function store(Request $request, $order_item_id)
    {

        $validated = $request->validate([
            'rating' => 'required|integer|between:1,5',
            'review' => 'required|string',
            'images.*' => 'nullable|image|mimes:png,jpg,jpeg,webp',
        ]);

        if (!empty($validated['images'][0])) {

            foreach ($validated['images'] as $idx => $image) {
                $validated['images'][$idx] = ImageHandler::upload($image);
            }
        }
        $validated['order_item_id'] = $order_item_id;
        $validated['customer_id'] = Auth::guard('customer')->user()->id;

        Review::create($validated);


        return back()->with('success', 'Review created successfully');
    }
}
