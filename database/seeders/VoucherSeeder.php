<?php

namespace Database\Seeders;

use App\Models\Voucher;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;
use DB;

class VoucherSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $vouchers = [
            [
                'code' => 'WELCOME10',
                'type' => 'percent',
                'number' => 10,
            ],
            [
                'code' => 'DISCOUNT50',
                'type' => 'amount',
                'number' => 50,
            ],
            [
                'code' => 'FESTIVE20',
                'type' => 'percent',
                'number' => 20,
            ],
            [
                'code' => 'SAVE100',
                'type' => 'amount',
                'number' => 100,
            ],
        ];

        foreach($vouchers as $voucher){
            Voucher::create($voucher);
        }
    }
}
