<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Banner extends Model
{
    //
    protected $fillable =[
        'tag',
        'title',
        'subtitle',
        'image',
        'link',
        'type',
    ];

    public static function getPromotionBanner(){
        return self::where('type', 'promotion');
    }
}
