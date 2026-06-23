<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    //
    protected $fillable = [
        'customer_id',
        'order_item_id',
        'rating',
        'review',
        'images',
    ];

    protected $casts = [
        'images' => 'array',
    ];
    
    public function orderItem(){
        return $this->belongsTo(OrderItem::class);
    }

    public function customer(){
        return $this->belongsTo(Customer::class);
    }

    public static function getFormattedData(){
        $reviews = Review::with(['customer:id,full_name,image','orderItem','orderItem.product','orderItem.stock']);

        // dd($reviews);
        return $reviews;
    }
}
