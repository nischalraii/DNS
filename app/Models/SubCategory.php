<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class SubCategory extends Model
{
    use SoftDeletes;
    //
    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'image',
        'status',
    ];

    public static function booted()
    {
        static::creating(function ($model) {
            $model->key = Str::uuid();
        });
    }

    public static function findFromKey($key)
    {
        return self::where('key', $key)->first();
    }

    public function category(){
        return $this->belongsTo(Category::class);
    }

    public function product(){
        return $this->hasMany(Product::class);
    }
}
