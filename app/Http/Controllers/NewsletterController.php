<?php

namespace App\Http\Controllers;

use App\Models\Newsletter;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NewsletterController extends Controller
{
    //
    public function index(){
        $newsletters = Newsletter::select(['email','created_at'])->get();
        return Inertia::render('backend/Pages/Newsletter/Index',[
            'newsletters' => $newsletters,
        ]);
    }

    public function store(Request $request){
        $validate = $request->validate([
            'email' => 'required|email|unique:newsletters,email'
        ],[
            'email.unique'=>'You are already subscribed to our newsletter.
            Thank you for your support.😊'
        ]);

        Newsletter::create($validate);

        return back()->with('success','Thank you for subscribing to our newsletter. 😊');
    }
}
