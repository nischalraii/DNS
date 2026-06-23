<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Category extends Model
{
    use SoftDeletes;
    //
    protected $fillable = [
        'name',
        'slug',
        'description',
        'image',
        'status',
        ];

    protected $hidden= [
        'created_at',
        'updated_at',
        'id',
    ];

    public static function booted()
    {
        static::creating(function ($model) {
            $model->key = Str::uuid();
        });
    }

    public static function active(){
        return self::where('status',1)->get();
    }

    public static function findFromKey($key){
        return self::where('key',$key)->first();
    }

    public function subCategories(){
        return $this->hasMany(SubCategory::class);
    }

    public function product(){
        return $this->hasMany(Product::class);
    }
}
