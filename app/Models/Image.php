<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Image extends Model
{
    use SoftDeletes;
    //

    protected $fillable = [
        'name',
        'imagable_id',
        'imagable_type',
    ];

    public function imagable(){
        return $this->morphTo();
    }
}
