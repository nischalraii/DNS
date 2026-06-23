<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{

    protected $fillable = [
        'payment_method',
        'payment_status',
    ];

    protected $casts = [
        'payment_status' => 'string',
    ];

    protected $hidden = [
        // Add any fields you want to hide from API responses
    ];

    public function order()
    {
        return $this->hasOne(Order::class);
    }
}
