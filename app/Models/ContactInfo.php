<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactInfo extends Model
{
    //
    protected $fillable = [
        'location',
        'email',
        'phone_number',
        'address',
        'main',
    ];

    protected $hidden = [
        'created_at',
        'updated_at',
    ];

    public static function getMain(){
        $main = self::where('main', 1)->select(['address','email','phone_number'])->first();
        return $main;
    }
}
