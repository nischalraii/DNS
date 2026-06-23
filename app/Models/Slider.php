<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Slider extends Model
{
    //
    protected $fillable =[
        'title',
        'subtitle',
        'description',
        'image',
        'text_align',
        'link',
        'status',
    ];

    protected $hidden = [
        'created_at',
        'updated_at',
    ];
}
