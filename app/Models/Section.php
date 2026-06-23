<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Section extends Model
{
    //
    protected $fillable = [
        'title',
        'status',
    ];

    public function products(){
        return $this->belongsToMany(Product::class,'section_products','section_id','product_id');
    }

}
