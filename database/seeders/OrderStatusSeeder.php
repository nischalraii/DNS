<?php

namespace Database\Seeders;

use App\Models\OrderStatus;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class OrderStatusSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        OrderStatus::create([
            'name' => 'pending',
            'display_name' => 'Pending'
        ]);

        OrderStatus::create([
            'name' => 'in_transit',
            'display_name' => 'In Transit'
        ]);

        OrderStatus::create([
            'name' => 'delivered',
            'display_name' => 'Delivered'
        ]);

        OrderStatus::create([
            'name' => 'returned',
            'display_name' => 'Returned'
        ]);

        OrderStatus::create([
            'name' => 'cancelled',
            'display_name' => 'Cancelled'
        ]);

    }
}
