<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Order extends Model
{
    //
    protected $fillable = [
        'order_number',
        'customer_id',
        'order_status_id',
        'shipping_id',
        'billing_id',
        'payment_id',
        'voucher_id',
    ];

    protected $appends = [
        'total_cost',
    ];

    public static function booted()
    {
        static::creating(function ($model) {
            $model->order_number = Str::random(12);
        });
    }

    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function customer()
    {
        return $this->belongsTo(Customer::class);
    }

    public function billingAddress()
    {
        return $this->belongsTo(ShippingAndBilling::class, 'billing_id');
    }

    public function shippingAddress()
    {
        return $this->belongsTo(ShippingAndBilling::class, 'shipping_id');
    }

    public function payment()
    {
        return $this->belongsTo(Payment::class);
    }

    public function voucher()
    {
        return $this->belongsTo(Voucher::class)->withTrashed();
    }

    // public function totalCost()
    // {
    //     $totalCost = $this->orderItems->sum(function ($item) {
    //         return round($item->unit_price * $item->quantity, 2); // Round to 2 decimal places
    //     });
    //     if ($this->voucher_id) {
    //         $voucher = $this->voucher();
    //         if ($voucher->type === "amount") {
    //             $totalCost -= $voucher->number;
    //         } else if ($voucher->type === "percent") {
    //             $totalCost -= ($voucher->amount / 100) * $totalCost;
    //         }
    //     }
    //     return $totalCost;
    // }

    // public function getTotalCostAttribute()
    // {
    //     return $this->totalCost();
    // }

    public function getFormattedData()
    {
        // Load related data if not already loaded
        $this->load([
            'orderItems.product',
            'orderItems.stock',
            'customer',
            'shippingAddress',
            'billingAddress',
            'payment',
        ]);

        // Calculate total cost
        $totalCost = $this->orderItems->sum(function ($item) {
            return round($item->unit_price * $item->quantity, 2); // Round to 2 decimal places
        });

        $voucher = $this->voucher;

        $discount = $voucher ? ($voucher->type === "amount" ? $voucher->number : ($voucher->number / 100) * $totalCost) : null;

        return [
            'order_number' => $this->order_number,
            'customer_id' => $this->customer_id,
            'customer' => $this->customer ? [
                'full_name' => $this->customer->full_name,
                'phone_number' => $this->customer->phone_number,
            ] : [
                'full_name' => $this->shippingAddress->full_name,
                'phone_number' => $this->shippingAddress->phone_number,
            ],
            'order_status' => OrderStatus::find($this->order_status_id)->display_name,
            'payment' => $this->payment ? [
                'method' => $this->payment->method,
                'status' => $this->payment->status,
            ] : null,
            'shipping_address' => $this->shippingAddress ? [
                'full_name' => $this->shippingAddress->full_name,
                'country' => $this->shippingAddress->country,
                'state' => $this->shippingAddress->state,
                'city' => $this->shippingAddress->city,
                'zip_code' => $this->shippingAddress->zip_code,
                'address' => $this->shippingAddress->address,
                'phone_number' => $this->shippingAddress->phone_number,
            ] : null,
            'billing_address' => $this->billingAddress ? [
                'full_name' => $this->billingAddress->full_name,
                'country' => $this->billingAddress->country,
                'state' => $this->billingAddress->state,
                'city' => $this->billingAddress->city,
                'zip_code' => $this->billingAddress->zip_code,
                'address' => $this->billingAddress->address,
                'phone_number' => $this->billingAddress->phone_number,
            ] : null,
            'created_at' => Carbon::parse($this->created_at),
            'images' => $this->orderItems->first()->product->getImages() ?? [],
            'total_cost' => $totalCost,
            'discount' => $discount??null,
            'grand_total' => $totalCost - $discount??0,
            'order_items_count' => $this->orderItems->count(),
            'order_items' => $this->orderItems->map(function ($item) {
                return [
                    'id' => $item->id,
                    'stock_id' => $item->stock_id,
                    'sku' => $item?->stock?->sku,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'color' => $item->stock ? Color::find($item->stock?->color_id)?->name : null,
                    'size' => $item->stock ? Size::find($item->stock?->size_id)?->name : null,
                    'images' => $item->product->has_multipleImage ? Color::find($item->stock?->color_id)?->images->pluck('name') : $item->product->getImages(),
                    'product' => $item->product ? [
                        'name' => $item->product->name,
                        'sku' => $item->product->sku,
                        'price' => $item->product->price,
                        'discount_percent' => $item->product->discount_percent,
                        'price_after_discount' => $item->product->price - ($item->product->price * $item->product->discount_percent / 100),
                        'category_id' => $item->product->category_id,
                        'sub_category_id' => $item->product->sub_category_id,
                        'brand_id' => $item->product->brand_id,
                        'images' => $item->product->getImages(),
                    ] : null,
                ];
            }),
        ];
    }
}
