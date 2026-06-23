<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Footer extends Model
{
    protected $fillable = [
        'social_links',
        'first',
        'second',
    ];

    protected $casts = [
        'social_links' => 'array',
        'first' => 'array',
        'second' => 'array',
    ];

}
