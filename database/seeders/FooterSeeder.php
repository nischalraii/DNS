<?php

namespace Database\Seeders;

use App\Models\Footer;
use Illuminate\Database\Seeder;

class FooterSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Define default data
        $sections = [
            'first' => [
                'title' => 'First',
                'children' => [
                    ['title' => 'About Us', 'link' => '#about-us'],
                    ['title' => 'Contact Us', 'link' => '#contact-us'],
                    ['title' => 'FAQ', 'link' => '#faq'],
                    ['title' => 'FAQ', 'link' => '#faq'],
                    ['title' => 'FAQ', 'link' => '#faq'],
                    ['title' => 'FAQ', 'link' => '#faq'],
                ],
            ],
            'second' => [
                'title' => 'Second',
                'children' => [
                    ['title' => 'Privacy Policy', 'link' => '#privacy-policy'],
                    ['title' => 'Terms of Service', 'link' => '#terms-of-service'],
                    ['title' => 'Terms of Service', 'link' => '#terms-of-service'],
                    ['title' => 'Terms of Service', 'link' => '#terms-of-service'],
                    ['title' => 'Terms of Service', 'link' => '#terms-of-service'],
                    ['title' => 'Support', 'link' => '#support'],
                ],
            ],
        ];

        // Create footer data
        Footer::create([
            'social_links' => [
                'facebook' => 'https://facebook.com',
                'instagram' => 'https://instagram.com',
                'twitter' => 'https://twitter.com',
            ],
            'first' => $sections['first'],
            'second' => $sections['second'],
        ]);
    }
}
