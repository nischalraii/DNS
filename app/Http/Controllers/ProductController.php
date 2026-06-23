<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Helpers\LinksHandler;
use App\Helpers\ToggleHandler;
use App\Models\Brand;
use App\Models\CartProduct;
use App\Models\Category;
use App\Models\Color;
use App\Models\Image;
use App\Models\Product;
use App\Models\Recommend;
use App\Models\SectionProduct;
use App\Models\Size;
use App\Models\Stock;
use App\Models\SubCategory;
use App\Models\Wishlist;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Support\Str;

class ProductController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:access_product', only: ['index']),
            new Middleware('permission:create_product', only: ['create', 'store']),
            new Middleware('permission:edit_product', only: ['edit', 'update']),
            new Middleware('permission:delete_product', only: ['destroy']),
        ];
    }

    private function validateData($data)
    {
        $rules = [
            'name' => 'required',
            'price' => 'required|numeric',
            'description' => 'required',
            'has_variant' => 'required|in:true,false',
            'has_multipleImage' => 'required|in:true,false',

            'specification' => 'array',
            'specification.*.key' => 'required',
            'specification.*.value' => 'required',

            'brand_key' => 'required|exists:brands,key',
            'category_key' => 'required|exists:categories,key',
            'sub_category_key' => 'nullable|exists:sub_categories,key',
            'discount_percent' => 'required|numeric|between:0,100',
            'images' => 'array',
            'images.*.name' => 'required',
            'color' => 'array',
            'color.*.name' => 'required',
            'color.*.hex_code' => ['required', 'regex:/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/'],
            'size' => 'array',
            'status' => 'required|in:active,inactive,draft',

            'stockData' => 'array',
            'stockData.*.color' => 'required',
            'stockData.*.size' => 'required',
            'stockData.*.sku' => 'required',
            'stockData.*.stock' => 'required|numeric|min:0',
            'stockData.*.price' => 'required|numeric|min:1',

            'recommend_type' => 'required|in:category,sub_category,brand,custom',
        ];
        if ($data->method() !== "PUT") {
            $rules['images.*.images.*'] = 'nullable|mimes:jpg,png,jpeg,gif,webp|max:2048';
        }

        $messages = [

            'brand_key' => 'Brand is required.',
            'category_key' => 'Category is required.',

            'images.array' => 'Product must have at least 1 image.',
            'images.*.name' => 'Image name not defined on image array.',
            'images.*.images.*' => 'Invalid image format. Supported formats:jpg,png,jpeg,gif,webp',

            'color.array' => 'Product must have at least 1 color variant.',
            'size.array' => 'Product must have at least 1 size variant.',

            'stockData.array' => 'Product must have at least 1 variant data.',
            'stockData.*.color' => 'Color not selected.',
            'stockData.*.size' => 'Size not selected.',
            'stockData.*.price' => 'Stock price cannot be less than 1.',
            'stockData.*.stock' => 'Stock quantity cannot be negative.',

            'specification.array' => 'Product must have atleast 1 specification.',
            'specification.*.key' => 'Specification key cannot be empty.',
            'specification.*.value' => 'Specification value cannot be empty.',

            'color.*.hex_code' => 'Color must be hex code',

        ];

        $validated = $data->validate($rules, $messages);
        return $validated;
    }

    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $searchTerm = $request->search ?? null;
        //
        $products = Product::select(['id', 'key', 'name', 'price', 'discount_percent', 'sku', 'brand_id', 'category_id', 'sub_category_id', 'status', 'has_multipleImage', 'has_variant'])
            ->with(['brand:id,name', 'category:id,name', 'subCategory:id,name', 'colors.images:id,imagable_id,name'])
            ->when($searchTerm, function ($query, $searchTerm) {
                $query->where('name', 'like', "%{$searchTerm}%");
            })
            ->paginate(10);

        $mappedProducts = $products->map(function ($product) {
            // Extract all images from colors
            $images = $product->getImages();
            $product->imagesArray = $images;

            // Return the modified product
            return $product;
        });

        return Inertia::render('backend/Pages/Product/Index', [
            'products' => $mappedProducts,
            'links' => LinksHandler::getLinks($products),
            'searchTerm' => $searchTerm,
            'can' => [
                'create' => $request->user()->hasPermission('create_product'),
                'edit' => $request->user()->hasPermission('edit_product'),
                'delete' => $request->user()->hasPermission('delete_product'),
            ]
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        $categories = Category::active();
        $brands = Brand::active();
        return Inertia::render('backend/Pages/Product/Create', [
            'categories' => $categories,
            'brands' => $brands,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        $validatedData = $this->validateData($request);

        DB::beginTransaction();


        try {

            $slug = Str::slug($validatedData['name']);

            $product = Product::create([
                'name' => $validatedData['name'],
                'slug' => $slug,
                'description' => $validatedData['description'],
                'specification' => json_encode($validatedData['specification']),
                'price' => $validatedData['price'],
                'discount_percent' => $validatedData['discount_percent'],
                'brand_id' => Brand::findFromKey($validatedData['brand_key'])->id,
                'category_id' => Category::findFromKey($validatedData['category_key'])->id,
                'sub_category_id' => SubCategory::findFromKey($validatedData['sub_category_key'])->id ?? null,
                'status' => $validatedData['status'],
                'has_variant' => $validatedData['has_variant'] === "true",
                'has_multipleImage' => $validatedData['has_multipleImage'] === "true",
            ]);

            if ($request->recommend_type === "custom") {
                if (!isset($request->recommended)) {
                    DB::rollBack();
                    return back()->with('error', 'Custom recommendation type must have atleast 1 product for recommendation.');
                }
            }

            if ($product->has_variant) {
                if (!isset($validatedData['color'])) {
                    DB::rollBack();
                    return back()->with('error', 'Color must have atleast 1 variant');
                }

                if (!isset($validatedData['size'])) {
                    DB::rollBack();
                    return back()->with('error', 'Size must have atleast 1 variant');
                }


                foreach ($validatedData['color'] as $color) {
                    Color::create([
                        'name' => $color['name'],
                        'hex_code' => $color['hex_code'],
                        'product_id' => $product->id,
                    ]);
                }

                foreach ($validatedData['size'] as $size) {
                    Size::create([
                        'name' => $size,
                        'product_id' => $product->id,
                    ]);
                }

                foreach ($validatedData['stockData'] as $stock) {
                    Stock::create([
                        'color_id' => $product->getColorByName($stock['color'])->id,
                        'size_id' => $product->getSizeByName($stock['size'])->id,
                        'sku' => $stock['sku'],
                        'stock' => $stock['stock'],
                        'price' => $stock['price'],
                        'product_id' => $product->id,
                    ]);
                }
            } else {
                Stock::create([
                    'stock' => $request->stock ?? 0,
                    'sku' => "default",
                    'price' => $product->price,
                    'product_id' => $product->id,
                ]);
            }


            if ($validatedData['has_multipleImage'] === "true") {
                foreach ($validatedData['images'] as $item) {
                    $colorVariant = $product->colors()->where('name', $item['name'])->first();
                    if ($colorVariant) {
                        if (isset($item['images'])) {

                            foreach ($item['images'] as $image) {
                                $imageName = ImageHandler::upload($image);
                                $image = Image::create([
                                    'name' => $imageName,
                                    'imagable_type' => 'App\Models\Color',
                                    'imagable_id' => $colorVariant->id,
                                ]);
                            }
                        } else {
                            DB::rollBack();
                            return back()->with('error', 'Each variant must have atleast 1 image');
                        }
                    } else {
                        DB::rollBack();
                        return back()->with('Color variant for the images not found');
                    }
                }
            } else {
                $item = $validatedData['images'][0];
                foreach ($item['images'] as $image) {
                    $imageName = ImageHandler::upload($image);
                    $image = Image::create([
                        'name' => $imageName,
                        'imagable_type' => 'App\Models\Product',
                        'imagable_id' => $product->id,
                    ]);
                }
            }

            Recommend::create([
                'product_id' => $product->id,
                'type' => $request->recommend_type,
                'recommended' => $request->recommended ?? null,
            ]);



            DB::commit();
            return redirect()->route('products.index')->with('success', 'Product created successfully.');
        } catch (Exception $e) {
            dd($e);
            DB::rollBack();
            return back()->with('error', $e->getMessage());
        }
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($key)
    {
        $product = Product::where('key', $key)
            ->with(['brand:id,key,name', 'category:id,key,name', 'subCategory:id,key,name', 'colors.images', 'recommend:type,recommended,product_id'])->first();

        if (!$product->has_multipleImage) {
            $product->images;
        }

        $categories = Category::select(['key', 'name'])->get();
        $brands = Brand::select(['key', 'name'])->get();

        $colors = $product->colors;
        $sizes = $product->sizes;

        $shownProds = $product->recommend->recommendedProducts();

        $stockData = $product->stockData;

        return Inertia::render('backend/Pages/Product/Edit', [
            'product' => $product,
            'categories' => $categories,
            'brands' => $brands,
            'colors' => $colors,
            'sizes' => $sizes,
            'stocks' => $stockData,
            'dbShownProds' => $shownProds,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $key)
    {
        // dd($request->all());
        //
        $validatedData = $this->validateData($request);

        DB::beginTransaction();

        try {

            $product = Product::findFromKey($key);

            $product->update([
                'name' => $validatedData['name'],
                'description' => $validatedData['description'],
                'specification' => json_encode($validatedData['specification']),
                'price' => $validatedData['price'],
                'discount_percent' => $validatedData['discount_percent'],
                'brand_id' => Brand::findFromKey($validatedData['brand_key'])->id ?? null,
                'category_id' => Category::findFromKey($validatedData['category_key'])->id ?? null,
                'sub_category_id' => SubCategory::findFromKey($validatedData['sub_category_key'])->id ?? null,
                'status' => $validatedData['status'],
            ]);

            if ($request->recommend_type === "custom") {
                if (!isset($request->recommended)) {
                    DB::rollBack();
                    return back()->with('error', 'Custom recommendation type must have atleast 1 product for recommendation.');
                }
            }


            if ($product->has_variant) {

                if (!isset($validatedData['color'])) {
                    DB::rollBack();
                    return back()->with('error', 'Color must have atleast 1 variant');
                }
                if (!isset($validatedData['size'])) {
                    DB::rollBack();
                    return back()->with('error', 'Size must have atleast 1 variant');
                }

                // Color arrays
                $dbColors = $product->colors->pluck('name')->toArray();
                $frontColors = collect($validatedData['color'])->map(function ($color) {
                    return $color['name'];
                })->toArray();

                $colorsToDelete = array_values(array_diff($dbColors, $frontColors));


                //sizes arrays
                $dbSizes = $product->sizes->pluck('name')->toArray();
                $frontSizes = $validatedData['size'];
                $sizesToDelete =  array_values(array_diff($dbSizes, $frontSizes));
                $sizesToAdd = array_values(array_diff($frontSizes, $dbSizes));

                //stock arrays
                $dbStock = $product->stockData->map(function ($stock) {
                    return $stock['sku'];
                })->toArray();
                $frontStock = collect($validatedData['stockData'])->map(function ($stock) {
                    return $stock['sku'];
                })->toArray();
                $stockToDelete = array_values(array_diff($dbStock, $frontStock));
                // $stockToAdd = array_diff($frontStock, $dbStock);


                foreach ($colorsToDelete as $item) {
                    $to_delete = $product->colors->firstWhere('name', $item);

                    if ($to_delete) {
                        // Delete related images
                        $to_delete->images->each(function ($image) {
                            ImageHandler::delete($image->name);
                            $image->delete(); // Delete each image individually
                        });

                        // Delete the color itself
                        $to_delete->delete();
                    }
                }

                $newColors = [];
                foreach ($validatedData['color'] as $index => $color) {
                    $newColors[$index] = Color::updateOrCreate([
                        'name' => $color['name'],
                        'product_id' => $product->id,
                    ], [
                        'hex_code' => $color['hex_code'],
                    ]);
                }

                foreach ($sizesToDelete as $item) {
                    $to_delete = $product->sizes->where('name', $item)->first();
                    $to_delete->delete();
                }

                $allSizes = $product->sizes;
                foreach ($sizesToAdd as  $size) {
                    $allSizes[] = Size::create([
                        'name' => $size,
                        'product_id' => $product->id,
                    ]);
                }


                foreach ($stockToDelete as $item) {
                    // Find the stock data entry that matches the color_id and size_id
                    $to_delete = $product->stockData->where('sku', $item);

                    // If the stock data is found, delete it
                    if ($to_delete->isNotEmpty()) {
                        $to_delete->each(function ($stockItem) {
                            $stockItem->delete(); // Delete the stock entry
                        });
                    }
                }


                foreach ($validatedData['stockData'] as $stock) {
                    foreach ($newColors as $newColor) {
                        if ($newColor->name === $stock['color']) {
                            $foundColor = $newColor;
                            break; // Exit the loop once a match is found
                        }
                    }

                    foreach ($allSizes as $newSize) {
                        if ($newSize->name === $stock['size']) {
                            $foundSize = $newSize;
                            break; // Exit the loop once a match is found
                        }
                    }

                    Stock::updateOrCreate([
                        'color_id' => $foundColor->id,
                        'size_id' => $foundSize->id,
                        'sku' => $stock['sku'],
                        'product_id' => $product->id,
                    ], [
                        'stock' => $stock['stock'],
                        'price' => $stock['price'],
                    ]);
                }


                if (!$product->has_multipleImage) {

                    $dbImages = $product->images->pluck('name')->toArray();
                    $frontImages = array_values(array_filter($request->images, function ($arr) {
                        return $arr['name'] !== "null" && $arr['name'] !== "undefined";
                    }));


                    if (isset($frontImages[0]['images'])) {
                        $frontImages = collect($frontImages)
                            ->flatMap(function ($item) {
                                return $item['images'];
                            })->values()->all();
                    } else {
                        DB::rollBack();
                        return back()->with('error', 'Product must have atleast 1 image');
                    }

                    $imagesToDelete = array_diff($dbImages, $frontImages);

                    foreach ($request->images as $index => $item) {
                        foreach ($item['images'] as $image) {
                            if (!is_string($image)) {
                                $imageName = ImageHandler::upload($image);
                                Image::create([
                                    'name' => $imageName,
                                    'imagable_id' => $product->id,
                                    'imagable_type' => 'App\Models\Product',
                                ]);
                            }
                        }
                    }

                    foreach ($imagesToDelete as $image) {
                        $product->images()->where('name', $image)->delete();
                    }
                } else {

                    $dbImages = $product->getImages()->toArray();

                    $frontImages = array_values(array_filter($request->images, function ($arr) {
                        return $arr['name'] !== "null" && $arr['name'] !== "undefined";
                    }));

                    foreach ($frontImages as $img) {
                        if (!isset($img['images'])) {
                            DB::rollBack();
                            return back()->with('error', 'Each Variant must have at least 1 image');
                        }
                    }

                    $allFrontImages = collect($frontImages)
                        ->flatMap(function ($item) {
                            return $item['images'];
                        })->values()->all();


                    $imagesToDelete = array_values(array_diff($dbImages, $allFrontImages));

                    foreach ($request->images as $index => $item) {
                        foreach ($item['images'] as $image) {
                            if (!is_string($image)) {
                                $color_id = $product->colors->where('name', $item['name'])->first()->id;
                                $imageName = ImageHandler::upload($image);
                                Image::create([
                                    'name' => $imageName,
                                    'imagable_id' => $color_id,
                                    'imagable_type' => 'App\Models\Color',
                                ]);
                            }
                        }
                    }

                    foreach ($imagesToDelete as $image) {
                        Image::where('name', $image)->delete();
                    }
                }
            } else {

                $dbImages = $product->images->pluck('name')->toArray();
                $frontImages = array_values(array_filter($request->images, function ($arr) {
                    return $arr['name'] !== "null" && $arr['name'] !== "undefined";
                }));


                if (isset($frontImages[0]['images'])) {
                    $frontImages = collect($frontImages)
                        ->flatMap(function ($item) {
                            return $item['images'];
                        })->values()->all();
                } else {
                    DB::rollBack();
                    return back()->with('error', 'Product must have atleast 1 image');
                }

                $imagesToDelete = array_diff($dbImages, $frontImages);

                $stock = $product->stockData()->first();
                $stock->update([
                    'stock' => $request->stock,
                ]);

                foreach ($request->images as $index => $item) {
                    foreach ($item['images'] as $image) {
                        if (!is_string($image)) {
                            $imageName = ImageHandler::upload($image);
                            Image::create([
                                'name' => $imageName,
                                'imagable_id' => $product->id,
                                'imagable_type' => 'App\Models\Product',
                            ]);
                        }
                    }
                }

                foreach ($imagesToDelete as $image) {
                    $product->images()->where('name', $image)->delete();
                }
            }

            $recommend = $product->recommend;

            $recommend->Update([
                'type' => $request->recommend_type,
                'recommended' => $request->recommended ?? null,
            ]);


            // dd("last");

            DB::commit();
            return redirect()->route('products.index')->with('success', 'Product updated successfully.');
        } catch (Exception $e) {
            dd($e);
            DB::rollBack();
            return back()->with('error', $e->getMessage());
        }
    }



    /**
     * Remove the specified resource from storage.
     */
    public function destroy($key)
    {
        $product = Product::findFromKey($key);
        DB::beginTransaction();
        try {
            $images = $product->getImages();
            foreach ($images as $image) {
                ImageHandler::trash($image);
            }

            if ($product->has_multipleImage) {
                $product->images()->delete();
                $colors = $product->colors;

                foreach ($colors as $color) {
                    $color->images()->delete();
                }
            } else {
                $product->images()->delete();
                $product->colors()->delete();
            }


            $product->sizes()->delete();

            $product->stockData()->delete();

            $wishlists = Wishlist::where('product_id', $product->id);
            $cartItems = CartProduct::where('product_id', $product->id);
            $section_products = SectionProduct::where('product_id', $product->id);

            foreach ($wishlists as $wishlist) {
                $wishlist->delete();
            }
            foreach ($cartItems as $cartItem) {
                $cartItem->delete();
            }
            foreach ($section_products as $prod) {
                $prod->delete();
            }

            $product->recommend->delete();

            $product->delete();

            DB::commit();
            return back()->with('success', 'Product deleted successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            return back()->with('error', $e->getMessage());
        }
    }


    public function fetchSubCategories($key)
    {
        $category = Category::where('key', $key)->first();
        if (!$category) {
            return response()->json([], 404);
        }

        $sub_categories = SubCategory::where('category_id', $category->id)->get()->map(function ($sub) {
            return [
                'value' => $sub->key,
                'label' => $sub->name,
            ];
        });
        return response()->json($sub_categories);
    }

    public function updateStatus(Request $request, $key)
    {
        $product = Product::findFromKey($key);

        if ($request->status === "inactive") {
            $wishlists = Wishlist::where('product_id', $product->id);
            $cartItems = CartProduct::where('product_id', $product->id);
            $section_products = SectionProduct::where('product_id', $product->id)->get();

            foreach ($wishlists as $wishlist) {
                $wishlist->delete();
            }
            foreach ($cartItems as $cartItem) {
                $cartItem->delete();
            }
            foreach ($section_products as $prod) {
                $prod->delete();
            }

            ToggleHandler::toggleStatus($product, $request->status);
        } else {
            ToggleHandler::toggleStatus($product, $request->status);
        }
        // return to_route('categories.index')->with('success', 'Category status updated successfully.');
    }
}
