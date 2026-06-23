<?php

namespace App\Http\Middleware;

use App\Models\ContactInfo;
use App\Models\Customer;
use App\Models\Footer;
use App\Models\MenuItem;
use App\Models\Wishlist;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    public function rootView(Request $request)
    {
        if ($request->is(['admin', 'admin/*'])) {
            return 'admin';
        }
        return 'app';
    }

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $admin = Auth::guard('web')->user();
        $customer = Auth::guard('customer')->user();
        
        $count['wishlist'] = Wishlist::getCount();
        $count['cart'] = Customer::getCount();

        $main_contact = ContactInfo::getMain();
        $footer = Footer::select(['social_links','first','second'])->first();

        $menus = MenuItem::getMenuData();

        $userRole = $request->user()?->getRole();

        // dd($request->user()?->getRole());
        
        return [
            ...parent::share($request),
            'auth' => [
                'admin' => $admin,
                'customer' => $customer,
                'userRole' => $userRole,
            ],
            'menus' => $menus,
            'count' => $count,
            'access' => [
                'orders' => $request->user()?->hasPermission('access_order'),
                'component' => $request->user()?->hasPermission('access_component'),
                'products' => $request->user()?->hasPermission('access_product'),
                'banner' => $request->user()?->hasPermission('access_banner'),
                'pages' => $request->user()?->hasPermission('access_page'),
                'sliders' => $request->user()?->hasPermission('access_slider'),
                'sections' => $request->user()?->hasPermission('access_section'),
                'menu' => $request->user()?->hasPermission('access_menu'),
                'newsletter' => $request->user()?->hasPermission('access_newsletter'),
                'messages' => $request->user()?->hasPermission('access_message'),
                'about_us' => $request->user()?->hasPermission('access_about_us'),
                'footer' => $request->user()?->hasPermission('access_footer'),
                'privacy_policy' => $request->user()?->hasPermission('access_privacy_policy'),
                'return_policy' => $request->user()?->hasPermission('access_return_policy'),
                'terms_and_condition' => $request->user()?->hasPermission('access_terms_and_condition'),
                'faq' => $request->user()?->hasPermission('access_faq'),
                'add_products' => $request->user()?->hasPermission('create_product'),
                'manage_products' => $request->user()?->hasPermission('access_product'),
                'trashed_products' => $request->user()?->hasPermission('access_trashed_product'),
                'reviews' => $request->user()?->hasPermission('access_review'),
            ],
            'main_contact' => $main_contact,
            'footer' => $footer,
            'ziggy' => fn() => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
            'flash' => [
                'message' => $request->session()->all(),
            ],
        ];
    }
}
