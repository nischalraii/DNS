<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Product extends Model
{
    use SoftDeletes;
    //
    protected $fillable = [
        'name',
        'slug',
        'specification',
        'description',
        'price',
        'discount_percent',
        'images',
        'category_id',
        'sub_category_id',
        'brand_id',
        'status',
        'has_variant',
        'has_multipleImage',
    ];

    protected $hidden = [
        'id',
        'created_at',
        'updated_at',
    ];

    protected $appends = ['price_after_discount', 'all_images', 'all_reviews'];

    public function images()
    {
        return $this->morphMany('App\Models\Image', 'imagable');
    }

    public function trashedImages()
    {
        return $this->morphMany('App\Models\Image', 'imagable')->withTrashed();
    }

    public static function booted()
    {
        static::creating(function ($model) {
            $model->key = Str::uuid();

            $rand_number = Str::random(12);

            while (Product::where('sku', $rand_number)->exists()) {
                $rand_number = Str::random(12);
            }

            $model->sku = $rand_number;
        });
    }

    public static function findFromKey($key)
    {
        return self::withTrashed()->where('key', $key)->first();
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function subCategory()
    {
        return $this->belongsTo(SubCategory::class);
    }

    public function brand()
    {
        return $this->belongsTo(Brand::class);
    }

    public function colors()
    {
        return $this->hasMany(Color::class);
    }

    public function trashedColors()
    {
        return $this->hasMany(Color::class)->withTrashed();
    }

    public function sizes()
    {
        return $this->hasMany(Size::class);
    }

    public function trashedSizes()
    {
        return $this->hasMany(Size::class)->withTrashed();
    }

    public function stockData()
    {
        return $this->hasMany(Stock::class);
    }

    public function trashedStockData()
    {
        return $this->hasMany(Stock::class);
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function section()
    {
        return $this->belongsToMany(Section::class, 'section_products', 'product_id', 'section_id');
    }

    public function recommend()
    {
        return $this->hasOne(Recommend::class);
    }

    public function getColorByName($name)
    {
        return $this->colors->filter(function ($color) use ($name) {
            return $color->name === $name; // Filter matching colors
        })->first();
    }

    public function getSizeByName($name)
    {
        return $this->sizes->filter(function ($size) use ($name) {
            return $size->name === $name; // Filter matching colors
        })->first();
    }

    public function getPriceAfterDiscountAttribute()
    {
        if ($this->discount_percent != 0) {
            return round($this->price - ($this->price * ($this->discount_percent / 100)), 2);
        }

        return $this->price; // Return the original price if there's no discount
    }

    public function getImages($needed = null)
    {
        if ($this->has_multipleImage) {
            if ($needed) {
                // Extract the names of the images from the colors
                $temp = Color::find($needed)->images();
                dd($temp);
                return $temp;
            } else {
                // Extract the names of the images from the colors
                $temp = $this->colors->flatMap(function ($color) {
                    return $color->images->pluck('name'); // Extract only the 'name' attribute
                });
                return $temp;
            }
        } else {
            // Extract the names of the images directly from the product's images
            return $this->images->pluck('name'); // Extract only the 'name' attribute
        }
    }

    public function getTrashedImages($needed = null)
    {
        if ($this->has_multipleImage) {
            if ($needed) {
                // Extract the names of the images from the colors
                $temp = Color::onlyTrashed()->find($needed)->images();
                return $temp;
            } else {
                // Extract the names of the images from the colors
                $temp = $this->trashedColors->flatMap(function ($color) {
                    return $color->trashedImages->pluck('name'); // Extract only the 'name' attribute
                });
                return $temp;
            }
        } else {
            // Extract the names of the images directly from the product's images
            return $this->trashedImages->pluck('name'); // Extract only the 'name' attribute
        }
    }

    public function getReviews()
    {
        return Review::whereIn('order_item_id', $this->orderItems->pluck('id'))->with(['customer:id,full_name,image'])->get();
    }

    public function getAllImagesAttribute()
    {
        return $this->getImages();
    }

    public function getAllReviewsAttribute()
    {
        return $this->getReviews();
    }

    public function getRecommendations()
    {
        $recommend = $this->recommend;
        $query = Product::query();

        // Determine the filter type
        switch ($recommend->type) {
            case "category":
                $query->where('category_id', $this->category_id);
                break;

            case "sub_category":
                $query->where('sub_category_id', $this->category_id);
                break;

            case "brand":
                $query->where('brand_id', $this->category_id);
                break;

            case "custom":
                if (empty($recommend->recommended)) {
                    return []; // Return an empty array if no recommendations
                }
                return Product::whereIn('key', $recommend->recommended)
                    ->get()
                    ->map(fn($prod) => $this->formatProduct($prod));
            default:
                return []; // Return an empty array for unknown types
        }

        // Apply additional filters and limit for non-custom recommendations
        $recommendedProds = $query
            ->where('id', '!=', $this->id) // Exclude the current product
            ->orderBy('created_at', 'DESC') // Order by creation date
            ->limit(4) // Limit to 4 products
            ->get() // Fetch the products
            ->map(fn($prod) => $this->formatProduct($prod));

        return $recommendedProds;
    }

    // Helper function to format a product
    private function formatProduct($prod)
    {
        return [
            'key' => $prod->key,
            'slug' => $prod->slug,
            'name' => $prod->name,
            'price' => $prod->price,
            'images' => $prod->getImages(),
            'discount_percent' => $prod->discount_percent,
            'price_after_discount' => round($prod->price - ($prod->price * ($prod->discount_percent / 100)), 2),
        ];
    }



    public function checkVariantStock($color_id, $size_id)
    {
        // Get the stocks associated with the product
        $stocks = $this->stockData;

        // Loop through each stock
        foreach ($stocks as $stock) {
            if ($this->has_variant) {
                // Extract stock variants as an array
                $selected = $stocks->where('color_id', $color_id)->where('size_id', $size_id)->first();

                if ($selected) {
                    // Check if the stock quantity is greater than zero
                    if ($selected->stock > 0) {
                        return [
                            'status' => 'success',
                            'message' => 'In stock',
                            'price' => $selected->price,
                        ];
                    } else {
                        return [
                            'status' => 'warning',
                            'message' => 'Out of stock',
                            'price' => $selected->price,
                        ];
                    }
                }
            } else {
                $default = $stocks->first();
                if ($default->stock > 0) {
                    return [
                        'status' => 'success',
                        'message' => 'In stock',
                        'price' => $default->price,
                    ];
                } else {
                    return [
                        'status' => 'warning',
                        'message' => 'Out of stock',
                        'price' => $default->price,
                    ];
                }
            }
        }

        // If no matching variant was found
        return [
            'status' => 'warning',
            'message' => 'Unavailable',
            'price' => null,
        ];
    }

    public function stockLeft($colorId, $sizeId)
    {
        // Get the stocks associated with the product
        $stocks = $this->stockData;

        if ($this->has_variant) {
            // Loop through each stock
            return $stocks->where('color_id', $colorId)->where('size_id', $sizeId)->first()->stock;
        } else {
            return $stocks->first()->stock;
        }
    }
}
