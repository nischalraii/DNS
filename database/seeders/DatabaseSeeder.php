<?php

namespace Database\Seeders;

use App\Models\AboutUs;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        $this->call([
            RoleSeeder::class,
            PermissionSeeder::class,
            UserSeeder::class,
            CustomerSeeder::class,
            CategorySeeder::class,
            SubCategorySeeder::class,
            BrandSeeder::class,
            BannerSeeder::class,
            SectionSeeder::class,
            OrderStatusSeeder::class,
            ContactInfoSeeder::class,
            AboutUsSeeder::class,
            FooterSeeder::class,
            SingleColumnSeeder::class,
            VoucherSeeder::class,
        ]);
    }
}
