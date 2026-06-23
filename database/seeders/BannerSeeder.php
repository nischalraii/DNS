<?php

namespace Database\Seeders;

use App\Models\Banner;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BannerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //

        $banners = [
            [
                'tag' => null,
                'title' => null,
                'subtitle' => null,
                'image' => null,
                'link' => null,
                'type'=>'advertisement',
            ],
            [
                'tag' => null,
                'title' => null,
                'image' => null,
                'link' => null,
                'type'=>'promotion',
            ],
            [
                'tag' => null,
                'title' => null,
                'subtitle' => null,
                'image' => null,
                'link' => null,
                'type'=>'promotion',
            ],
        ];

        foreach($banners as $banner){
            Banner::create($banner);
        }
    }
}
