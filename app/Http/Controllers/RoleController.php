<?php

namespace App\Http\Controllers;

use App\Helpers\ToggleHandler;
use App\Http\Controllers\Controller;  // Add this at the top of your controller
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;

use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class RoleController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:view_role', only: ['index']),
            new Middleware('permission:create_role', only: ['create','store']),
            new Middleware('permission:edit_role', only: ['edit','update','updateStatus']),
            new Middleware('permission:delete_role', only: ['destroy']),
        ];
    }

    //
    public function index(Request $request)
    {
        $roles = Role::with('permissions')->get()->map(function ($role) {
            return [
                'key' => $role->key,
                'name' => $role->name,
                'display_name' => $role->display_name,
                'description' => $role->description,
                'status' => $role->status,
                'permission' => $role->permissions->map(function ($perm) {
                    return [
                        'key' => $perm->key,
                        'name' => $perm->name,
                        'display_name' => $perm->display_name,
                    ];
                }),
            ];
        });
        return Inertia::render('backend/Pages/Role/Index', [
            'roles' => $roles,
            'can' => [
                'create_role' => $request->user()->hasPermission('create_role'),
                'edit_role' => $request->user()->hasPermission('edit_role'),
                'delete_role' => $request->user()->hasPermission('delete_role'),
            ]
        ]);
    }

    public function create()
    {
        $permissions = Permission::select(['key', 'name', 'display_name', 'status'])->where('status', 1)->get();
        return Inertia::render('backend/Pages/Role/Create',[
            'permissions' => $permissions,
        ]);
    }
    public function store(Request $request)
    {
        // Validate the request data
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:roles,name',
            'display_name' => 'nullable|string|max:255',
            'description' => 'nullable|string|max:255',
            'permissions' => 'nullable|array', // Validate permissions as an array
            'permissions.*' => 'exists:permissions,key', // Ensure each permission exists
        ]);

        // Transform the name to lowercase and replace spaces with underscores
        $name = strtolower(str_replace(' ', '_', $validated['name']));

        // Create the role using the transformed name
        $role = Role::create([
            'name' => $name,
            'display_name' => $validated['display_name'],
            'description' => $validated['description'],
        ]);

        if (isset($validated['permissions'])) {
            $role->permissions()->sync(
                Permission::whereIn('key', $validated['permissions'])->pluck('id')->toArray()
            );
        } else {
            $role->permissions()->sync([]); // Remove all permissions if none are provided
        }

        // Redirect to the roles index with a success message
        return redirect()->route('roles.index')
            ->with('success', 'Role created successfully.');
    }
    public function edit($key)
    {
        // Fetch the role by the key
        $role = Role::with('permissions')->where('key', $key)->firstOrFail();

        $permissions = Permission::all()->map(function ($perm) {
            return [
                'key' => $perm->key,
                'name' => $perm->name,
                'display_name' => $perm->display_name,
            ];
        });

        // Transform the role into an array if needed, otherwise just pass the model
        $roleData = [
            'key' => $role->key,
            'name' => $role->name,
            'display_name' => $role->display_name,
            'description' => $role->description,
            'permissions' => $role->permissions->map(function ($perm) {
                return [
                    'key' => $perm->key,
                    'name' => $perm->name,
                    'display_name' => $perm->display_name,
                ];
            }),
        ];

        // Pass the role data to the Inertia view
        return Inertia::render('backend/Pages/Role/Edit', [
            'role' => $roleData,
            'permissions' => $permissions,
        ]);
    }

    public function update(Request $request, $key)
    {
        // Validate the incoming request data
        $validatedData = $request->validate([
            'name' => 'required|string|max:255|unique:roles,name,' . $key . ',key',
            'display_name' => 'nullable|string|max:255',
            'description' => 'nullable|string|max:255',
            'permissions' => 'nullable|array', // Validate permissions as an array
            'permissions.*' => 'exists:permissions,key', // Ensure each permission exists
        ]);

        // Find the role by the key
        $role = Role::where('key', $key)->firstOrFail();

        // Update the role with the validated data
        $role->update([
            'name' => strtolower(str_replace(' ', '_', $validatedData['name'])),
            'display_name' => $validatedData['display_name'],
            'description' => $validatedData['description'],
        ]);

        // Sync the permissions with the role
        if (isset($validatedData['permissions'])) {
            $role->permissions()->sync(
                Permission::whereIn('key', $validatedData['permissions'])->pluck('id')->toArray()
            );
        } else {
            $role->permissions()->sync([]); // Remove all permissions if none are provided
        }

        // Redirect to the roles index with a success message
        return redirect()->route('roles.index')
            ->with('success', 'Role updated successfully.');
    }


    public function destroy($key)
    {
        // Find the role by the key
        $role = Role::where('key', $key)->firstOrFail();

        $role->syncPermissions([]);

        // Delete the role
        $role->delete();

        // Redirect to the roles index with a success message
        return redirect()->route('roles.index')
            ->with('success', 'Role deleted successfully.');
    }

    public function updateStatus(Request $request, $key)
    {
        // dd($request->all());
        $role = Role::findFromKey($key);

        if ($request->status === 0) {

            $users = User::all();

            foreach ($users as $user) {
                $user->removeRole($role);
            }
        }
        ToggleHandler::toggleStatus($role, $request->status);
    }


}
