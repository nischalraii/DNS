<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;


class Voucher extends Model
{
    use SoftDeletes;
    //
    protected $fillable=[
        'key',
        'code',
        'type',
        'number',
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

    
}
