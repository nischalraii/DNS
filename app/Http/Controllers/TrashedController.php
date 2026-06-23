<?php

namespace App\Http\Controllers;

use App\Helpers\ImageHandler;
use App\Helpers\LinksHandler;
use App\Models\Product;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class TrashedController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:access_trashed_product', only: ['index']),
            new Middleware('permission:restore_trashed_product', only: ['restore']),
            new Middleware('permission:delete_trashed_product', only: ['destroy']),
        ];
    }

    //
    public function index(Request $request)
    {
        //
        $products = Product::onlyTrashed()->select(['id', 'key', 'name', 'price', 'discount_percent', 'sku', 'brand_id', 'category_id', 'sub_category_id', 'status', 'has_multipleImage', 'has_variant'])
            ->with(['brand:id,name', 'category:id,name', 'subCategory:id,name', 'colors.images:id,imagable_id,name'])
            ->where('status', 'active')
            ->paginate(10);

        $mappedProducts = $products->map(function ($product) {
            // Extract all images from colors
            $images = $product->getTrashedImages();
            $product->imagesArray = $images;

            // Return the modified product
            return $product;
        });

        return Inertia::render('backend/Pages/Trashed/Index', [
            'products' => $mappedProducts,
            'links' => LinksHandler::getLinks($products),
            'can' => [
                'restore' => $request->user()->hasPermission('restore_trashed_product'),
                'delete' => $request->user()->hasPermission('delete_trashed_product'),
            ]
        ]);
    }


    public function restore($key)
    {
        $product = Product::findFromKey($key);
        DB::beginTransaction();
        try {
            $images = $product->getTrashedImages();
            foreach ($images as $image) {
                ImageHandler::restoreTrashed($image);
            }

            if ($product->has_multipleImage) {
                $product->trashedImages()->restore();
                $trashedColors = $product->trashedColors;

                foreach($trashedColors as $color){
                    $color->trashedImages()->restore();
                }
            } else {
                $product->trashedImages()->restore();
                $product->trashedColors()->restore();
            }
            if ($product->has_variant) {
                $product->trashedSizes()->restore();
            }
            $product->trashedStockData()->restore();

            $product->recommend()->restore(); 

            $product->restore();

            DB::commit();
            return back()->with('success', 'Product restored successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            return back()->with('error', $e->getMessage());
        }
    }

    public function destroy($key)
    {
        $product = Product::findFromKey($key);
        DB::beginTransaction();
        try {
            $images = $product->getTrashedImages();
            foreach ($images as $image) {
                ImageHandler::deleteTrashed($image);
            }

            if ($product->has_multipleImage) {
                $product->trashedImages()->forceDelete();
                $trashedColors = $product->trashedColors;

                foreach($trashedColors as $color){
                    $color->trashedImages()->forceDelete();
                }
            } else {
                $product->trashedImages()->forceDelete();
                $product->trashedColors()->forceDelete();
            }
            if ($product->has_variant) {
                $product->trashedSizes()->forceDelete();
            }
            $product->trashedStockData()->forceDelete();

            $product->recommend()->forceDelete();

            $product->forceDelete();

            DB::commit();
            return back()->with('success', 'Product deleted successfully.');
        } catch (Exception $e) {
            DB::rollBack();
            return back()->with('error', $e->getMessage());
        }
    }
}
