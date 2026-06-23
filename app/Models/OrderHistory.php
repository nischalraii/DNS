<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderHistory extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id',
        'order_status_id',
    ];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    public function orderStatus()
    {
        return $this->belongsTo(OrderStatus::class, 'order_status_id');
    }

    public static function getOrderHistoriesWithDetails($orderId)
    {
        return self::with(['order', 'orderStatus'])
            ->where('order_id', $orderId)
            ->get()
            ->map(function ($history) {
                return [
                    'id' => $history->id,
                    'order_number' => $history->order->order_number, // Get order number
                    'order_status_name' => $history->orderStatus->display_name, // Get order status display name
                    'created_at' => $history->created_at,
                    'updated_at' => $history->updated_at,
                ];
            });
    }
}
