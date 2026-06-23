<?php

use App\Http\Controllers\ApiController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\File;

// Route::get('/user', function (Request $request) {
//     return $request->user();
// })->middleware('auth:sanctum');

Route::get('/products', [ApiController::class, 'products']);
Route::get('/shop-products', [ApiController::class, 'shopProducts']);


Route::get('/sub_categories', [ApiController::class, 'subCategories']);
Route::get('/check_product_stock', [ApiController::class, 'checkProductStock']);


Route::get('/about-images', [ApiController::class, 'getAboutUsImages']);
Route::get('/reviews/{key}', [ApiController::class,'fetchReviews']);
Route::get('/vouchers/{code}', [ApiController::class,'fetchVouchers']);
