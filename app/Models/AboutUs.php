<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AboutUs extends Model
{
    //
    protected $fillable = [
        'first',
        'second',
        'third',
    ];

    protected $casts = [
        'first' => 'array',
        'second' => 'array',
        'third' => 'array',
    ];
}
