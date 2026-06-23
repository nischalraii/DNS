<?php

namespace Database\Seeders;

use App\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        Role::create([
            'name' => 'super_admin',
            'display_name' => 'Super User Administrator', // optional
            'description' => 'User has all permissions', // optional
        ]);
        
        Role::create([
            'name' => 'admin',
            'display_name' => 'User Administrator', // optional
            'description' => 'User has all permissions except for some', // optional
        ]);

        Role::create([
            'name' => 'user',
            'display_name' => 'Normal User', // optional
            'description' => 'Normal User is allowed to login and view stuffs', // optional
        ]);
    }
}
