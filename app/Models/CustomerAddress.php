<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CustomerAddress extends Model
{
    //
    protected $fillable = [
        'customer_id',
        'full_name',
        'country',
        'state',
        'city',
        'zip_code',
        'address',
        'phone_number',
        'type',
    ];
    
}
