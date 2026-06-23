<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Color extends Model
{
    use SoftDeletes;
    //
    protected $fillable = [
        'name',
        'hex_code',
        'product_id',
    ];
    
    protected $hidden = [
        'created_at',
        'updated_at',
        'product_id',

    ];

    public function images(){
        return $this->morphMany('App\Models\Image','imagable');
    }

    public function trashedImages(){
        return $this->morphMany('App\Models\Image','imagable')->withTrashed();
    }

}
