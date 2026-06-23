<?php

namespace App\Http\Controllers;

use App\Models\ContactInfo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactInfoController extends Controller
{
    //
    public function index()
    {
        $contactInfo = ContactInfo::all();
        return Inertia::render('backend/Pages/ContactInfo/Index',[
            'contacts' => $contactInfo,
        ]);
    }

    public function store(Request $request){
        $validated = $request->validate([
            'location' => 'required',
            'email' => 'required|email',
            'phone_number' => 'required|numeric|digits:10',
            'address' => 'required',
        ]);
        ContactInfo::create($validated);
        return redirect()->back()->with('success', 'Contact Info Added Successfully');
    }

    public function update(Request $request,$id)
    {
        $validated = $request->validate([
            'location' => 'required',
            'email' => 'required| email',
            'address' => 'required',
            'phone_number' => 'required|numeric| digits:10',
        ]);

        $contact = ContactInfo::find($id);

        $contact->update($validated);

        return redirect()->back()->with('success', 'Contact information updated successfully.');
    }

    public function updateMain($id){
        $contact = ContactInfo::find($id);

        $prev = ContactInfo::where('main',1)->first();
        if($contact->id===$prev?->id){
            return back()->with('error','Selected Contact Info is already the main contact info.');
        }else{
            $prev?->update(['main' => 0]);
            $contact->update(['main' => 1]);
        }
        return back()->with('success','Main contact info updated successfully.');
    }

    public function destroy($id){
        $contact = ContactInfo::find($id);
        $contact->delete();
        return redirect()->back()->with('success', 'Contact Info Deleted Successfully');
    }
}
