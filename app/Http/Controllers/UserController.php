<?php

namespace App\Http\Controllers;


use App\Http\Controllers\Controller;  // Add this at the top of your controller
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller implements HasMiddleware
{

    public static function middleware(): array
    {
        return [
            new Middleware('permission:view_user', only: ['index']),
            new Middleware('permission:edit_user', only: ['edit', 'update', 'updateStatus']),
            new Middleware('permission:delete_user', only: ['destroy']),
        ];
    }
    
    public function index(Request $request)
    {
        // Fetch and transform admin data
        $admins = User::select(['key', 'name', 'email','status'])->get()->map(function ($user) {
            $cust = User::findFromKey($user->key);

            $user->roles = $cust->roles;

            return $user;
        })->toArray();

        // Pass all users to Inertia
        return Inertia::render('backend/Pages/User/Index', [
            'users' => $admins,
            'can' => [
                'edit_user' => $request->user()->hasPermission('edit_user'),
                'delete_user' => $request->user()->hasPermission('delete_user'),
            ]
        ]);
    }

    public function create(){
        $roles = Role::select('key','display_name')->where('status',1)->get();
        return Inertia::render('backend/Pages/User/Create',[
            'roles' => $roles,
        ]);
    }


    public function edit($key)
    {
        $user = User::findFromKey($key);

        $roles = Role::all();
        return Inertia::render('backend/Pages/User/Edit', [
            'user' => $user,
            'user_roles' => $user->roles,
            'roles' => $roles,
        ]);
    }

    public function update(Request $request, $key)
    {
        $user = User::findFromKey($key);

        $roles = Role::whereIn('key', json_decode($request->roles, true))->get();

        // Map the roles to their display names (or names if preferred)
        $roleNames = $roles->map(function ($role) {
            return $role->id; // or $role->name if you prefer
        })->toArray();
        $user->syncRoles($roleNames);

        $user->name = $request->name;
        $user->email = $request->email;
        $user->save();

        return redirect()->route('users.index')->with('success', 'User Roles Updated Successfully!');
    }

    public function destroy($key){
        $user = User::findFromKey($key);
        $user->delete();
        return redirect()->route('users.index')->with('success', 'User Deleted Successfully!');
    }

    public function updateStatus(Request $request  , $key){
        $request->validate([
            'newStatus' => 'required|boolean',
        ]);
        $user = User::findFromKey($key);
        if($user->name==="Super Admin"|| $user->id===1){
            return redirect()->back()->with('error', 'Cannot change status of super admin');
        }
        $user->status = $request->newStatus;
        $user->save();
        return redirect()->route('users.index')->with('success', 'User Status Updated Successfully!');
    }

    public function updatePassword(Request $request,$key){
        $request->validate([
            'password' => 'required|min:8|confirmed'
        ]);

        $user= User::findFromKey($key);
        $user->password = Hash::make($request->password);
        $user->save();
        return redirect()->route('users.index')->with('success', 'User Password Updated Successfully!');
    }
}
