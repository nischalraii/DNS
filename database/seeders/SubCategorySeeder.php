<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\SubCategory;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class SubCategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $faker = \Faker\Factory::create();

        // Get all category IDs
        $categoryIds = Category::all()->pluck('id');

        // Create multiple subcategories
        for ($i = 0; $i < 5; $i++) {  // Adjust the number to create more or fewer subcategories
            $name = $faker->word();
            SubCategory::create([
                'name' => $name,
                'slug' => Str::slug($name),
                'category_id' => $faker->randomElement($categoryIds),  // Assign a random category
            ]);
        }
    }
}
