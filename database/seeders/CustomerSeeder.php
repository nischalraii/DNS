<?php

namespace Database\Seeders;

use App\Models\Customer;
use App\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CustomerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $userRole = Role::where('name','user')->first();
        //
        $user = Customer::create([
            'full_name' => 'User Test',
            'email' => 'user@user.com',
            'phone_number' => '9841000000',
            'password' => bcrypt('password'),
        ]);
        $user->addRole($userRole);
    }
}
