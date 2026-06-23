<?php

namespace Database\Seeders;

use App\Models\AboutUs;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class AboutUsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        AboutUs::create([
            'first' => json_encode([
                'title' => 'About Us',
                'description' => 'This is a description of the about us page',
                'image' => null,
            ]),
            'second' => json_encode([
                'title' => 'Our Mission',
                'description' => 'This is a description of the our mission page',
                'image' => null,
            ]),
            'third' => json_encode([
                'title' => 'Our Vision',
                'description' => 'This is a description of the our vision page',
                'children' => [
                    [
                        'title' => 'Our Vision 1',
                        'description' => 'This is a description of the our vision 1 page',
                        'icon' => null,
                    ],
                    [
                        'title' => 'Our Vision 2',
                        'description' => 'This is a description of the our vision 2 page',
                        'icon' => null,
                    ],
                    [
                        'title' => 'Our Vision 3',
                        'description' => 'This is a description of the our vision 3 page',
                        'icon' => null,
                    ],
                ],
            ]),
        ]);
    }
}
