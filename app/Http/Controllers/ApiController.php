<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Review;
use App\Models\SubCategory;
use App\Models\Voucher;
use Illuminate\Http\Request;

class ApiController extends Controller
{
    //
    public function shopProducts(Request $request)
    {
        $sort_order = $request->sort_order;
        $name = $request->input('name', '');

        $brandId = Brand::where('slug',$request->brand)->first();
        $categoryId = Category::where('slug',$request->category)->first();


        // Set the number of items per page
        $perPage = $request->input('perPage', 8);

        // Query products without the price filter
        $query = Product::query();

        $query->when($categoryId, function ($q) use ($categoryId) {
            return $q->where('category_id', $categoryId->id);
        });

        $query->when($brandId, function ($q) use ($brandId) {
            return $q->where('brand_id', $brandId->id);
        });

        $query->with("colors")->with("sizes");


        // Fetch products first, then filter by price in PHP
        $products = $query->get();

        // dd($products);

        // Filter by price using the accessor
        if ($request->has('price')) {
            $priceRange = explode(',', $request->input('price', '0,1000000'));
            $minPrice = floatval($priceRange[0]);
            $maxPrice = floatval($priceRange[1]);

            // Filter by the price_after_discount accessor
            $products = $products->filter(function ($product) use ($minPrice, $maxPrice) {
                return $product->price_after_discount >= $minPrice && $product->price_after_discount <= $maxPrice;
            });
        }


        // Sort the filtered products by price_after_discount in PHP if sort_order is provided
        if ($sort_order) {
            $products = $products->sortBy(function ($product) use ($sort_order) {
                return $product->price_after_discount;
            }, SORT_REGULAR, $sort_order === "DESC");
        }


        $mappedProducts = $products->where('status', 'active')->map(function ($prod) {
            return [
                'key' => $prod->key,
                'slug' => $prod->slug,
                'all_images' => json_decode($prod->getImages()) ?? null,
                'price' => $prod->price,
                'discount_percent' => $prod->discount_percent,
                'price_after_discount' => $prod->price_after_discount,
                'has_variant' => $prod->has_variant,
                'name' => $prod->name,
                'colors' => $prod->colors,
                'sizes' => $prod->sizes,
                'sku' => $prod->sku,
                'category' => Category::find($prod->category_id)->name ?? null,
                'brand' => Brand::find($prod->brand_id)->name ?? null,
            ];
        });

        // Paginate manually after filtering
        $paginatedProducts = $mappedProducts->forPage($request->input('page', 1), $perPage)->values();

        return response()->json([
            'data' => $paginatedProducts,
            'links' => [
                'current_page' => $request->input('page', 1),
                'last_page' => ceil($mappedProducts->count() / $perPage),
                'per_page' => $perPage,
                'total' => $mappedProducts->count(),
            ],
        ]);
    }


    public function products(Request $request)
    {
        $sort_order = $request->sort_order;
        $name = $request->input('name', '');

        $brandId = Brand::findFromKey($request->brand);
        $categoryId = Category::findFromKey($request->category);


        // Set the number of items per page
        $perPage = $request->input('perPage', 8);

        // Query products without the price filter
        $query = Product::query();


        $query->when($categoryId, function ($q) use ($categoryId) {
            return $q->where('category_id', $categoryId->id);
        });

        $query->when($brandId, function ($q) use ($brandId) {
            return $q->where('brand_id', $brandId->id);
        });

        $query->with("colors")->with("sizes");


        // Fetch products first, then filter by price in PHP
        $products = $query->get();

        // dd($products);

        // Filter by price using the accessor
        if ($request->has('price')) {
            $priceRange = explode(',', $request->input('price', '0,1000000'));
            $minPrice = floatval($priceRange[0]);
            $maxPrice = floatval($priceRange[1]);

            // Filter by the price_after_discount accessor
            $products = $products->filter(function ($product) use ($minPrice, $maxPrice) {
                return $product->price_after_discount >= $minPrice && $product->price_after_discount <= $maxPrice;
            });
        }


        // Sort the filtered products by price_after_discount in PHP if sort_order is provided
        if ($sort_order) {
            $products = $products->sortBy(function ($product) use ($sort_order) {
                return $product->price_after_discount;
            }, SORT_REGULAR, $sort_order === "DESC");
        }


        $mappedProducts = $products->where('status', 'active')->map(function ($prod) {
            return [
                'key' => $prod->key,
                'slug' => $prod->slug,
                'all_images' => json_decode($prod->getImages()) ?? null,
                'price' => $prod->price,
                'discount_percent' => $prod->discount_percent,
                'price_after_discount' => $prod->price_after_discount,
                'has_variant' => $prod->has_variant,
                'name' => $prod->name,
                'colors' => $prod->colors,
                'sizes' => $prod->sizes,
                'sku' => $prod->sku,
                'category' => Category::find($prod->category_id)->name ?? null,
                'brand' => Brand::find($prod->brand_id)->name ?? null,
            ];
        });

        // Paginate manually after filtering
        $paginatedProducts = $mappedProducts->forPage($request->input('page', 1), $perPage)->values();

        return response()->json([
            'data' => $paginatedProducts,
            'links' => [
                'current_page' => $request->input('page', 1),
                'last_page' => ceil($mappedProducts->count() / $perPage),
                'per_page' => $perPage,
                'total' => $mappedProducts->count(),
            ],
        ]);
    }


    public function checkProductStock(Request $request)
    {
        $product = Product::findFromKey($request->product);

        // Call the method from the Product model
        $stockCheckResult = $product->checkVariantStock($request->color, $request->size);

        return response()->json($stockCheckResult);
    }

    public function getAboutUsImages()
    {
        $directory = public_path('/frontend/images/about'); // Path to the 'about' directory
        $files = scandir($directory); // Get all files in the directory

        // Filter to include only image files
        $images = array_filter($files, function ($file) use ($directory) {
            $path = $directory . '/' . $file;
            return is_file($path) && preg_match('/\.(jpg|jpeg|png|gif|webp)$/i', $file);
        });

        // Create URLs for the images
        $imageUrls = array_values(array_map(function ($image) {
            return $image;
        }, $images));

        return response()->json($imageUrls);
    }

    public function fetchReviews(Request $request, $key)
    {
        // Find the product using the key
        $product = Product::findFromKey($key);

        if (!$product) {
            return response()->json(['error' => 'Product not found'], 404);
        }

        $sortOrder = $request->sort_order;
        $star = $request->star;

        // Fetch reviews for the product's order items
        $query = Review::whereIn('order_item_id', $product->orderItems->pluck('id'))
            ->with(['customer:id,full_name,image']);

        // Apply sorting based on sort order
        if ($sortOrder === "Latest") {
            $query->latest();
        } elseif ($sortOrder === "Oldest") {
            $query->oldest();
        }

        // Apply star filter if provided
        if ($star && $star != 0) {
            $query->where('rating', $star);
        }

        // Paginate the results
        $paginated = $query->paginate(1);

        // Aggregate star counts in a single query
        $starCounts = Review::whereIn('order_item_id', $product->orderItems->pluck('id'))
            ->selectRaw("
                COUNT(*) as total,
                SUM(CASE WHEN rating = 5 THEN 1 ELSE 0 END) as star_5,
                SUM(CASE WHEN rating = 4 THEN 1 ELSE 0 END) as star_4,
                SUM(CASE WHEN rating = 3 THEN 1 ELSE 0 END) as star_3,
                SUM(CASE WHEN rating = 2 THEN 1 ELSE 0 END) as star_2,
                SUM(CASE WHEN rating = 1 THEN 1 ELSE 0 END) as star_1,
                AVG(rating) as average_rating
            ")
            ->first();

        // Return the response as JSON
        return response()->json([
            'data' => $paginated,
            'count' => [
                'total' => $starCounts->total,
                'star_5' => (int)$starCounts->star_5,
                'star_4' => (int)$starCounts->star_4,
                'star_3' => (int)$starCounts->star_3,
                'star_2' => (int)$starCounts->star_2,
                'star_1' => (int)$starCounts->star_1,
                'average_rating' => round((float)$starCounts->average_rating, 1), // Rounded to 1 decimal places

            ],
        ]);
    }

    public function fetchVouchers(Request $request, $code)
    {
        $voucher = Voucher::where('code', $code)->where('status',1)->select(['code','number','type'])->first();

        if ($voucher) {
            return response()->json([
                'status' => 'success',
                'data' => $voucher,
                'message' => 'Valid Voucher',
            ]);
        }

        return response()->json([
            'status' => 'error',
            'data' => null,
            'message' => 'Invalid Voucher',
        ]); // Use HTTP 404 for not found
    }
}
