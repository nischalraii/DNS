<?php

namespace App\Http\Controllers;

use App\Models\SingleColumn;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;

class SingleColumnController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:access_privacy_policy', only: ['privacyIndex']),
            new Middleware('permission:access_return_policy', only: ['returnIndex']),
            new Middleware('permission:access_terms_and_condition', only: ['termsIndex']),
            new Middleware('permission:edit_privacy_policy', only: ['privacyUpdate']),
            new Middleware('permission:edit_return_policy', only: ['returnUpdate']),
            new Middleware('permission:edit_terms_and_condition', only: ['termsUpdate']),

        ];
    }

    /**
     * Display a listing of the resource.
     */
    public function privacyIndex(Request $request)
    {
        //
        $privacy_policy = SingleColumn::getPrivacyPolicy();

        return Inertia::render('backend/Pages/SingleColumn/PrivacyPolicy',[
            'privacy_policy' => $privacy_policy,
            'can' => [
                'edit' => $request->user()->hasPermission('edit_privacy_policy'),
            ],
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function privacyUpdate(Request $request)
    {
        //
        $validated = $request->validate([
            'content' => 'required',
        ]);
        $privacy_policy = SingleColumn::getPrivacyPolicy();
        $privacy_policy->update([
            'content' => $request->content,
        ]);
        return back()->with('success','Privacy Policy updated successfully');
    }
   
    public function termsIndex(Request $request)
    {
        //
        $terms_and_condition = SingleColumn::getTermsAndCondition();

        return Inertia::render('backend/Pages/SingleColumn/TermsAndCondition',[
            'terms_and_condition' => $terms_and_condition,
            'can' => [
                'edit' => $request->user()->hasPermission('edit_terms_and_condition'),
            ],
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function termsUpdate(Request $request)
    {
        //
        $validated = $request->validate([
            'content' => 'required',
        ]);
        $terms_and_condition = SingleColumn::getTermsAndCondition();
        $terms_and_condition->update([
            'content' => $request->content,
        ]);
        return back()->with('success','Terms and Condition updated successfully');
    }
   
    public function returnIndex(Request $request)
    {
        //
        $return_policy = SingleColumn::getReturnPolicy();

        return Inertia::render('backend/Pages/SingleColumn/ReturnPolicy',[
            'return_policy' => $return_policy,
            'can' => [
                'edit' => $request->user()->hasPermission('edit_return_policy'),
            ],
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function returnUpdate(Request $request)
    {
        //
        $validated = $request->validate([
            'content' => 'required',
        ]);
        $return_policy = SingleColumn::getReturnPolicy();
        $return_policy->update([
            'content' => $request->content,
        ]);
        return back()->with('success','Return Policy updated successfully');
    }
   
}
