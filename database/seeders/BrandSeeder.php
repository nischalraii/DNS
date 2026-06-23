<?php

namespace Database\Seeders;

use App\Models\Brand;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BrandSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        Brand::create([
            'name' => 'Brand One',
            'slug' => 'brand-one',
            'status' => 1,
        ]);
        Brand::create([
            'name' => 'Brand Two',
            'slug' => 'brand-two',
            'status' => 1,
        ]);
    }
}
