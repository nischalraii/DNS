<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;

use Illuminate\Auth\Passwords\CanResetPassword as PasswordsCanResetPassword;
use Illuminate\Contracts\Auth\CanResetPassword;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Session;
use Laratrust\Contracts\LaratrustUser;
use Laratrust\Traits\HasRolesAndPermissions;
use Laravel\Sanctum\HasApiTokens;

use App\Models\Order;
use Illuminate\Support\Facades\App;

class Customer extends Authenticatable implements LaratrustUser, CanResetPassword, MustVerifyEmail
{
    use HasFactory, Notifiable, HasRolesAndPermissions, SoftDeletes, HasApiTokens, PasswordsCanResetPassword;

    protected $fillable = [
        'full_name',
        'email',
        'phone_number',
        'password',
        'image',
    ];

    protected $hidden = [
        'password',
        'created_at',
        'updated_at',
    ];

    public function getRole()
    {
        return $this->roles()->first()->name ?? null;
    }

    public function wishlistItems()
    {
        return $this->belongsToMany(Product::class, 'wishlists', 'customer_id', 'product_id');
    }

    public function cartProducts()
    {
        return $this->hasMany(CartProduct::class);
    }

    public function addresses()
    {
        return $this->hasMany(CustomerAddress::class);
    }

    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public static function getCount()
    {
        $customer = Auth::guard('customer')->user();
        $cartProducts = $customer ? $customer->cartProducts : Session::get('cart', []);

        return count($cartProducts);
    }


    public static function getCartProducts()
    {
        $customer = Auth::guard('customer')->user();
        $cartProducts = $customer ? $customer->cartProducts : Session::get('cart', []);


        $stockIds = collect($cartProducts)->pluck('stock_id'); // Extract stock IDs

        // Eager load stocks with related product, color, and size
        $stocks = Stock::whereIn('id', $stockIds)->with(['product', 'color', 'size'])->get();

        $mappedCartProducts = collect($cartProducts)->map(function ($item) use ($stocks) {
            $stock = $stocks->firstWhere('id', $item['stock_id']); // Find stock in preloaded data
            if (!$stock || !$stock->product) {
                return null; // Handle cases where stock or product is missing
            }

            $product = $stock->product; // Get the product

            $discounted_price = $stock->price - (($product->discount_percent / 100) * $stock->price);

            return [
                'key' => $item['key'] ?? $item['id'],
                'product_id' => $product->id,
                'name' => $product->name,
                'price' => $discounted_price,
                'color' => $stock->color->name ?? 'Default', // Handle possible null values
                'size' => $stock->size->name ?? 'Default',
                'images' => $product->getImages(),
                'quantity' => $item['quantity'],
                'total_price' => round((float)$item['quantity'] * $discounted_price, 2),
            ];
        })->filter(); // Remove null entries if any stock or product is missing

        return $mappedCartProducts;
    }
}
