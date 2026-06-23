<?php

namespace Database\Seeders;

use App\Models\Section;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SectionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        Section::create([
            'title' => "New Arrival",
            'status' => 1,
        ]);
        Section::create([
            'title' => "Best Seller",
            'status' => 1,
        ]);
    }
    
}
