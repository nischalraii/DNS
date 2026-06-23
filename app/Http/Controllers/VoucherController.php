<?php

namespace App\Http\Controllers;

use App\Helpers\LinksHandler;
use App\Helpers\ToggleHandler;
use App\Models\Voucher;
use Illuminate\Http\Request;
use Inertia\Inertia;

class VoucherController extends Controller
{
    //
    public function index()
    {
        $vouchers = Voucher::paginate(9);
        return Inertia::render('backend/Pages/Voucher/Index', [
            'vouchers' => $vouchers->items(),
            'links' => LinksHandler::getLinks($vouchers),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|unique:vouchers,code',
            'type' => 'required|in:amount,percent',
            'number' => [
                'required',
                'numeric',
                function ($attribute, $value, $fail) use ($request) {
                    if ($request->type === 'percent' && ($value < 1 || $value > 100)) {
                        $fail('Number must be between 1 and 100 when type is percent.');
                    }
                    if ($request->type === 'amount' && $value <= 0) {
                        $fail('Num must be greater than 0 when type is amount.');
                    }
                },
            ],
        ]);

        Voucher::create($validated);

        return back()->with('success', 'New Voucher Created Successfully');
    }

    public function update(Request $request, $key)
    {
        $voucher = Voucher::findFromKey($key);
        $validated = $request->validate([
            'code' => 'required|unique:vouchers,code,'.$voucher->id,
            'type' => 'required|in:amount,percent',
            'number' => [
                'required',
                'numeric',
                function ($attribute, $value, $fail) use ($request) {
                    if ($request->type === 'percent' && ($value < 1 || $value > 100)) {
                        $fail('Number must be between 1 and 100 when type is percent.');
                    }
                    if ($request->type === 'amount' && $value <= 0) {
                        $fail('Num must be greater than 0 when type is amount.');
                    }
                },
            ],
        ]);

        $voucher->update($validated);

        return back()->with('success', 'Voucher Updated Successfully');
    }

    public function destroy(Request $request,$key){
        $voucher = Voucher::findFromKey($key);
        $voucher->delete();

        return back()->with('success','Voucher Deleted Successfully');
    }

    public function updateStatus(Request $request, $key)
    {
        $voucher = Voucher::findFromKey($key);
        ToggleHandler::toggleStatus($voucher, $request->status);
        return back()->with('success', 'Voucher status updated successfully.');
    }
}
