<?php

namespace Database\Seeders;

use App\Models\Role;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $s_adminRole = Role::where('name','super_admin')->first();
        $adminRole = Role::where('name','admin')->first();
        //
        $s_admin = User::create([
            'name' => 'Super Admin',
            'email' => 'sadmin@admin.com',
            'password' => bcrypt('password'),
            'status'=>1,
        ]);
        $s_admin->addRole($s_adminRole);
        
        $admin = User::create([
            'name' => 'Admin',
            'email' => 'admin@admin.com',
            'password' => bcrypt('password'),
            'status'=>1,
        ]);
        $admin->addRole($adminRole);
    }
}
