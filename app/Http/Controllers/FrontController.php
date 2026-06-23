<?php

namespace App\Http\Controllers;

use App\Models\AboutUs;
use App\Models\AdvertisementBanner;
use App\Models\Banner;
use App\Models\Brand;
use App\Models\Category;
use App\Models\ContactInfo;
use App\Models\Customer;
use App\Models\CustomerAddress;
use App\Models\FAQ;
use App\Models\OrderStatus;
use App\Models\Product;
use App\Models\Section;
use App\Models\SingleColumn;
use App\Models\Slider;
use App\Models\SubCategory;
use App\Models\Wishlist;
use DebugBar\DebugBar;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class FrontController extends Controller
{
    //
    public function index(Request $request)
    {

        $sliders = Slider::where('status', true)->select(['title', 'subtitle', 'description', 'image', 'text_align', 'link', 'status'])->get();

        $advertisementBanner = Banner::select(['tag', 'title', 'subtitle', 'link', 'image'])->where('type', 'advertisement')->first();

        $promotions = Banner::getPromotionBanner()->get();

        $categories = Category::inRandomOrder()->take(4)->select(['key', 'name', 'image'])->where('status', 1)->whereNotNull('image')->get();

        $first = Section::where('id', 1)->with(['products', 'products.colors', 'products.sizes'])->first();
        $second = Section::where('id', 2)->with(['products', 'products.colors', 'products.sizes'])->first();

        return Inertia::render('frontend/Pages/LandingPage', [
            'sliders' => $sliders,
            'advertisementBanner' => $advertisementBanner,
            'promotions' => $promotions,
            'categories' => $categories,
            'sections' => [
                'first' => $first,
                'second' => $second,
            ]
        ]);
    }

    public function about()
    {
        $aboutUs = AboutUs::first();
        $first = $aboutUs->first;
        $second = $aboutUs->second;
        $third = $aboutUs->third;
        return Inertia::render('frontend/Pages/About', [
            'dbFirst' => $first,
            'dbSecond' => $second,
            'dbThird' => $third,
        ]);
    }

    public function contact()
    {
        $contacts = ContactInfo::all();
        return Inertia::render('frontend/Pages/Contact', [
            'contacts' => $contacts,
        ]);
    }

    public function shop(Request $request)
    {
        $categories = Category::select(['key', 'name','slug'])->get();
        
        $brands = Brand::select(['key', 'name','slug'])->get();
        
        $category = Category::where('slug', $request->query('category_key'))->select(['key', 'name','slug'])->first();
        $sub_category = SubCategory::where('slug',$request->query('sub_category_key'))->select(['key','name','slug'])->first();
        
        return Inertia::render('frontend/Pages/Shop', [
            'categories' => $categories,
            'brands' => $brands,
            'category' => $category,
            'sub_category' => $sub_category,
        ]);
    }

    public function productDetail($slug)
    {
        $product = Product::where('slug',$slug)->where('status',1)->first();

        if(!$product){
            return to_route('index')->with('error','Product not found.');
        }
        
        $prodArray = $product->toArray();
        $prodArray['images'] = json_decode($product->images, true);
        $prodArray['specification'] = json_decode($product->specification, true);
        $prodArray['images'] = $product->getImages();
        $prodArray['review'] = $product->getReviews();

        if (!$product) {
            return redirect()->route('shop')->with('error', 'Product not found!');
        }

        $recommendations = $product->getRecommendations();

        return Inertia::render('frontend/Pages/ProductDetail', [
            'product' => $prodArray,
            'colors' => $product->colors,
            'sizes' => $product->sizes,
            'recommendations' => $recommendations,

        ]);
    }

    public function allReviews($productKey){
        $product = Product::findFromKey($productKey);
        if(!$product){
            return back()->with('error', 'Product not found');
        }

        $reviews = $product->getReviews();
        return Inertia::render('frontend/Pages/ReviewPage',[
            'product' => $product,
            'reviews' => $reviews,
        ]);
    }

    public function myAccount()
    {
        $customer = Auth::guard('customer')->user();
        $addresses = $customer->addresses;


        $orders = $customer->orders()->with('orderItems')->latest()->take(3)->get();

        $mappedOrders = $orders->map(function ($order) {
            return $order->getFormattedData();
        });

        return Inertia::render('frontend/Pages/Dashboard/MyAccount', [
            'addresses' => $addresses,
            'orders' => $mappedOrders ?? null,
        ]);
    }

    public function userInfo()
    {
        return Inertia::render('frontend/Pages/Dashboard/UserInfo');
    }

    public function userAddress()
    {
        $customer = Auth::guard('customer')->user();
        $addresses = $customer->addresses;
        return Inertia::render('frontend/Pages/Dashboard/AddressBook', [
            'addresses' => $addresses,
        ]);
    }

    public function orderSuccess()
    {
        return Inertia::render('frontend/Pages/OrderConfirm');
    }

    public function allOrders()
    {
        $customer = Auth::guard('customer')->user();
        $orders = $customer->orders()->latest()->get();

        $formattedOrder = $orders->map(function ($order) {
            return $order->getFormattedData();
        });
        return Inertia::render('frontend/Pages/Dashboard/OrderDetail', [
            'orders' => $formattedOrder,
        ]);
    }

    public function faqs()
    {
        $faqs = FAQ::all();
        $formatted['rows'] = $faqs->map(function ($faq) {
            return [
                'title' => $faq->question,
                'content' => $faq->answer,
            ];
        });
        return Inertia::render('frontend/Pages/FAQ', [
            'data' => $formatted,
        ]);
    }

    public function privacyPolicy($type)
    {
        $privacy_policy = SingleColumn::getPrivacyPolicy();
        $terms_and_condition = SingleColumn::getTermsAndCondition();
        $return_policy = SingleColumn::getReturnPolicy();
        return Inertia::render('frontend/Pages/Policy', [
            'privacy_policy' => $privacy_policy,
            'terms_and_condition' => $terms_and_condition,
            'return_policy' => $return_policy,
            'type' => $type,
        ]);
    }

    public function review()
    {
        $customer = Auth::guard('customer')->user();
        $delivered_id = OrderStatus::where('name', 'delivered')->first()->id;

        // Filter orders with eager-loaded 'payment' where payment_status is 'Completed'
        $allOrderItems = $customer->orders()
            ->where('order_status_id', $delivered_id) // Filter by 'delivered' status
            ->whereHas('payment', function ($query) {
                $query->where('payment_status', 'Completed'); // Filter orders where payment status is 'Completed'
            })
            ->with(['orderItems.product', 'orderItems.stock', 'orderItems.review','orderItems.stock.color','orderItems.stock.color.images']) // Eager-load 'orderItems' and their relationships
            ->get()
            ->pluck('orderItems') // Extract only 'orderItems' from the orders
            ->flatten(); // Flatten the collection to remove nested arrays

        [$reviewedOrderItems, $nonReviewedOrderItems] = $allOrderItems->partition(function ($orderItem) {
            return $orderItem->review !== null; // Check if the 'review' relationship exists
        });

        // Resetting the indexes of both collections
        $reviewedOrderItems = $reviewedOrderItems->values();
        $nonReviewedOrderItems = $nonReviewedOrderItems->values();

        // Return orders to Inertia view
        return Inertia::render('frontend/Pages/Dashboard/Review', [
            'reviewedOrderItems' => $reviewedOrderItems,
            'nonReviewedOrderItems' => $nonReviewedOrderItems,
        ]);
    }
}
