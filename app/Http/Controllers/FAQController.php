<?php

namespace App\Http\Controllers;

use App\Models\FAQ;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;

class FAQController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:access_faq', only: ['index']),
            new Middleware('permission:create_faq', only: ['store']),
            new Middleware('permission:edit_faq', only: ['update']),
        ];
    }

    //
    public function index(Request $request)
    {
        $data = FAQ::select(['id', 'question', 'answer'])->get();
        $can = [
            'create' => $request->user()->hasPermission('create_faq'),
            'edit' => $request->user()->hasPermission('edit_faq'),
        ];
        return Inertia::render('backend/Pages/FAQ/Index', [
            'data' => $data,
            'can' => $can,
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'question' => 'required',
            'answer' => 'required',
        ]);
        FAQ::create($data);
        return redirect()->route('faqs.index')->with('success', 'New FAQ created successfully');
    }

    public function update(Request $request, $id)
    {
        $faq = FAQ::find($id);
        $data = $request->validate([
            'question' => 'required',
            'answer' => 'required',
        ]);

        $faq->update($data);
        return redirect()->route('faqs.index')->with('success', 'FAQ updated successfully');
    }
}
