<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        Category::create([
            'name' => 'Hoodies',
            'slug' => 'hoodies',
            'status' => 1,
        ]);
        Category::create([
            'name' => 'Tshirt',
            'slug' => 'tshirt',
            'status' => 1,

        ]);
    }
}
