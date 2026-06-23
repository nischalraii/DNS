<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create()
    {
        if(Auth::guard('customer')->user()){
            return redirect()->route('index');
        }
        return Inertia::render('frontend/Pages/Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $credentials = $request->only('email', 'password');

        if (Auth::guard('customer')->attempt($credentials)) {
            return redirect()->to('/')->with("success", "Logged in Successfully!");
        }else{
            return back()->with('error', 'The provided credentials do not match our records.');
        }

    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request)
    {
        Auth::guard('customer')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/login')->with('success','Logged out successfully!');
    }

    public function adminLogin()
    {
        if(Auth::guard('web')->check()){
            return redirect()->route('admin.dashboard');
            }
        return Inertia::render('backend/Pages/Auth/Login');
    }

    public function adminLoginStore(Request $request)
    {
        
        $credentials = $request->only('email', 'password');
        // Attempt to authenticate the user
        if (Auth::guard('web')->attempt($credentials)) {
            // Check if the authenticated user's status is 1
            if (Auth::guard('web')->user()->name !== "Super Admin" || Auth::guard('web')->user()->id !== 1) {
                if (Auth::guard('web')->user()->status !== 1) {
                    Auth::guard('web')->logout();
                    return redirect()->back()->with('error', 'Your account is inactive. Please contact support.');
                }
            }
            // Regenerate session and redirect
            $request->session()->regenerate();
            return to_route('admin.dashboard')->with("success", "User Logged In Successfully!");
        }
        // Handle failed authentication
        return back()->with('error', 'The provided credentials do not match our records.');
    }

    public function adminRegister(Request $request)
    {
        $validated = $request->validate([
            'password' => 'required|string|min:8|confirmed',
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
        ]);
        $validated['status'] = 0;

        $user = User::create($validated);

        $roleKeys = explode(',', $request->roles);

        foreach ($roleKeys as $key) {
            $found = Role::where('key', $key)->first();

            if ($found) {
                $user->addRole($found);
            }
        }

        return to_route('users.index')->with('success', 'User created successfully!');
    }

    public function adminLogout(Request $request): RedirectResponse
    {
        Auth::guard('web')->logout();

        $request->session()->forget('web');

        // $request->session()->regenerateToken();

        return redirect('/admin/login')->with("success", value: "User Logged Out Successfully!");
    }
}
