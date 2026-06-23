<?php

namespace App\Http\Controllers;

use App\Helpers\LinksHandler;
use App\Models\ContactUs;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactUsController extends Controller
{
    //
    public function index(){
        $contacts = ContactUs::select(['full_name','email','subject','reply','message','created_at'])->paginate(2);
        
        return Inertia::render('backend/Pages/ContactUs/Index',[
            'contacts' => $contacts->items(),
            'links' => LinksHandler::getLinks($contacts),
        ]);
    }

    public function store(Request $request){
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|email',
            'subject' => 'required',
            'message' => 'required',
        ]);

        ContactUs::create($validated);

        return back()->with('success','Your message has been received successfully.😊');
    }
}
