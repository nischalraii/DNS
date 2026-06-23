<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ShippingAndBilling extends Model
{
    //
    protected $fillable = [
        'order_id',
        'full_name',
        'country',
        'city',
        'address',
        'phone_number',
        'state',
        'zip_code',
        'type',
    ];
}
