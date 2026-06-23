<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Recommend extends Model
{
    use SoftDeletes;
    //
    protected $fillable = [
        'product_id',
        'type',
        'recommended',
    ];

    protected $casts = [
        'recommended' => 'array',
    ];

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function recommendedProducts()
    {
        $prodKeys = $this->recommended??[];
        $products = count($prodKeys)<0 ? [] : Product::whereIn('key', $prodKeys)->get();

        return $products;
    }
}
