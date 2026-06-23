<?php

use App\Http\Controllers\AboutUsController;
use App\Http\Controllers\AdvertisementBannerController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\BannerController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\CartProductController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ContactInfoController;
use App\Http\Controllers\ContactUsController;
use App\Http\Controllers\CustomerAddressController;
use App\Http\Controllers\CustomerController;
use App\Http\Controllers\FAQController;
use App\Http\Controllers\FooterController;
use App\Http\Controllers\FrontController;
use App\Http\Controllers\MenuItemController;
use App\Http\Controllers\NewsletterController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\PermissionController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\SectionController;
use App\Http\Controllers\ShippingAndBillingController;
use App\Http\Controllers\SingleColumnController;
use App\Http\Controllers\StandAloneController;
use App\Http\Controllers\SubCategoryController;
use App\Http\Controllers\SliderController;
use App\Http\Controllers\TrashedController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\VoucherController;
use App\Http\Controllers\WishlistController;
use App\Http\Middleware\RestrictWebGuard;
use App\Models\CustomerAddress;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

// Route::get('/', function () {
//     return Inertia::render('Welcome', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });

// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');

Route::get('/', [FrontController::class, 'index'])->name('index');
Route::get('about-us', [FrontController::class, 'about'])->name('about');
Route::get('contact-us', [FrontController::class, 'contact'])->name('contact');
Route::get('shop', [FrontController::class, 'shop'])->name('shop');
Route::get('product/{slug}', [FrontController::class, 'productDetail'])->name('productDetail');
Route::get('product/review/{key}', [FrontController::class, 'allReviews'])->name('allReviews');
Route::get('faq', [FrontController::class, 'faqs'])->name('faq');
Route::get('policies/{type}', [FrontController::class, 'privacyPolicy'])->name('privacy-policy');
Route::post('newsletters/subscribe', [NewsletterController::class, 'store'])->name('newsletters.subscribe');
Route::post('contacts', [ContactUsController::class, 'store'])->name('contacts.store');

Route::group([RestrictWebGuard::class], function () {
    Route::get('cart', [CartProductController::class, 'index'])->name('cart');
    Route::post('cart', [CartProductController::class, 'store'])->name('cart.store');
    Route::put('cart', [CartProductController::class, 'update'])->name('cart.update');
    Route::delete('cart', [CartProductController::class, 'destroy'])->name('cart.destroy');
    
    Route::get('shipping-and-billing', [ShippingAndBillingController::class, 'index'])->name('shippingAndBilling');
    Route::post('shipping-and-billing', [ShippingAndBillingController::class, 'store'])->name('storeAddress');
    Route::get('order-success', [FrontController::class, 'orderSuccess'])->name('orderSuccess');
    
    Route::post('order', [OrderController::class, 'store'])->name('order.store');
    
    Route::get('wishlist', [WishlistController::class, 'index'])->name('wishlist');
    Route::post('wishlist', [WishlistController::class, 'store'])->name('wishlist.store');
    Route::delete('wishlist', [WishlistController::class, 'destroy'])->name('wishlist.remove');
});

Route::middleware('auth:customer')->group(callback: function () {
    Route::get('profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
    
    Route::get('my_account', [FrontController::class, 'myAccount'])->name('myAccount');
    
    Route::get('user_info', [FrontController::class, 'userInfo'])->name('userInfo');
    Route::put('update_details', [CustomerController::class, 'updateDetails'])->name('updateDetails');
    Route::put('update_login_details', [CustomerController::class, 'updateLoginDetails'])->name('updateLoginDetails');
    
    Route::get('user_address', [FrontController::class, 'userAddress'])->name('userAddress');
    Route::post('addresses', [CustomerAddressController::class, 'store'])->name('addresses.store');
    Route::delete('addresses', [CustomerAddressController::class, 'destroy'])->name('addresses.destroy');
    
    Route::get('all_orders', [FrontController::class, 'allOrders'])->name('allOrders');
    Route::put('orders/cancel/{order_number}', [OrderController::class, 'cancelOrder'])->name('orders.cancel');
    
    Route::get('review', [FrontController::class, 'review'])->name('review');
    Route::post('review/{order_item_id}', [ReviewController::class, 'store'])->name('review.store');
});


Route::prefix('admin')->middleware('auth:web')->group(function () {
    Route::get('dashboard', [StandAloneController::class, 'dashboard'])->name('admin.dashboard');
    Route::get('components', [StandAloneController::class, 'component'])->name('admin.components');
    Route::get('banners', [StandAloneController::class, 'banner'])->name('admin.banners');
    Route::get('system-settings', [StandAloneController::class, 'systemSetting'])->name('admin.settings');

    Route::resource('products', ProductController::class)->except(['show']);
    Route::put('products/status/{key}', [ProductController::class, 'updateStatus'])->name('products.status');
    Route::get('products/trashed', [TrashedController::class, 'index'])->name('trashed.index');
    Route::post('products/trashed/restore/{key}', [TrashedController::class, 'restore'])->name('trashed.restore');
    Route::delete('products/trashed/{key}', [TrashedController::class, 'destroy'])->name('trashed.destroy');

    Route::resource('categories', CategoryController::class)->except(['show']);
    Route::put('categories/status/{key}', [CategoryController::class, 'updateStatus'])->name('categories.status');

    Route::resource('sub_categories', SubCategoryController::class)->except(['show']);
    Route::put('sub_categories/status/{key}', [SubCategoryController::class, 'updateStatus'])->name('sub_categories.status');
    Route::get('/products/sub_categories/{key}', [ProductController::class, 'fetchSubCategories']);


    Route::resource('brands', BrandController::class)->except(['show']);
    Route::put('brands/status/{key}', [BrandController::class, 'updateStatus'])->name('brands.status');

    Route::resource('/roles', RoleController::class)->except(['show']);
    Route::put('roles/status/{key}', [RoleController::class, 'updateStatus'])->name('roles.updateStatus');
    Route::resource('/permissions', PermissionController::class)->except(['show']);

    Route::resource('users', UserController::class)->except('show');
    Route::post('/users/register', [AuthenticatedSessionController::class, 'adminRegister'])->name('users.register');
    Route::put('/users/updateStatus/{key}', [UserController::class, 'updateStatus'])->name('users.updateStatus');

    Route::resource('sliders', SliderController::class)->except('show');
    Route::put('sliders/status/{key}', [SliderController::class, 'updateStatus'])->name('sliders.status');

    Route::get('advertisement_banners', [BannerController::class, 'advertisementIndex'])->name('advertisement_banners.index');
    Route::post('advertisement_banners', [BannerController::class, 'advertisementStore'])->name('advertisement_banners.store');
    Route::get('promotion_banners', [BannerController::class, 'promotionIndex'])->name('promotion_banners.index');
    Route::post('promotion_banners/', [BannerController::class, 'promotionStore'])->name('promotion_banners.store');

    Route::resource('sections', SectionController::class)->except(['show']);

    Route::get('vouchers', [VoucherController::class, 'index'])->name('vouchers.index');
    Route::post('vouchers', [VoucherController::class, 'store'])->name('vouchers.store');
    Route::put('vouchers/{key}', [VoucherController::class, 'update'])->name('vouchers.update');
    Route::delete('vouchers/{key}', [VoucherController::class, 'destroy'])->name('vouchers.destroy');
    Route::put('/vouchers/updateStatus/{key}', [VoucherController::class, 'updateStatus'])->name('vouchers.updateStatus');

    Route::get('orders', [OrderController::class, 'index'])->name('orders.index');
    Route::get('orders/{order_number}', [OrderController::class, 'show'])->name('orders.show');
    Route::put('orders/{order_number}', [OrderController::class, 'update'])->name('orders.update');

    Route::get('contact-info', [ContactInfoController::class, 'index'])->name('contact-info.index');
    Route::post('contact-info', [ContactInfoController::class, 'store'])->name('contact-info.store');
    Route::put('contact-info/{id}', [ContactInfoController::class, 'update'])->name('contact-info.update');
    Route::delete('contact-info/{id}', [ContactInfoController::class, 'destroy'])->name('contact-info.destroy');
    Route::put('contact-info/main/{id}', [ContactInfoController::class, 'updateMain'])->name('contact-info.update-main');

    Route::get('faqs', [FAQController::class, 'index'])->name('faqs.index');
    Route::post('faqs', [FAQController::class, 'store'])->name('faqs.store');
    Route::put('faqs/{id}', [FAQController::class, 'update'])->name('faqs.update');

    Route::get('about-us', [AboutUsController::class, 'index'])->name('about-us.index');
    Route::put('about-us/{section}', [AboutUsController::class, 'update'])->name('about-us.update');

    Route::get('footers', [FooterController::class, 'index'])->name('footers.index');
    Route::put('footers', [FooterController::class, 'update'])->name('footers.update');

    Route::get('privacy-policy', [SingleColumnController::class, 'privacyIndex'])->name('privacy-policy.index');
    Route::put('privacy-policy', [SingleColumnController::class, 'privacyUpdate'])->name('privacy-policy.update');

    Route::get('return-policy', [SingleColumnController::class, 'returnIndex'])->name('return-policy.index');
    Route::put('return-policy', [SingleColumnController::class, 'returnUpdate'])->name('return-policy.update');

    Route::get('terms-and-condition', [SingleColumnController::class, 'termsIndex'])->name('terms-and-condition.index');
    Route::put('terms-and-condition', [SingleColumnController::class, 'termsUpdate'])->name('terms-and-condition.update');

    Route::get('menu-items', [MenuItemController::class, 'index'])->name('menu-items.index');
    Route::post('menu-items', [MenuItemController::class, 'store'])->name('menu-items.store');
    Route::put('menu-items/{id}', [MenuItemController::class, 'update'])->name('menu-items.update');
    Route::delete('menu-items/{id}', [MenuItemController::class, 'destroy'])->name('menu-items.destroy');

    Route::get('reviews', [ReviewController::class, 'index'])->name('reviews.index');

    Route::get('newsletters', [NewsletterController::class, 'index'])->name('newsletters.index');

    Route::get('contacts', [ContactUsController::class, 'index'])->name('contacts.index');
});

require __DIR__ . '/auth.php';
