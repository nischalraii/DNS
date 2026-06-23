<?php

namespace App\Http\Controllers;


use App\Http\Controllers\Controller;  // Add this at the top of your controller
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;


use App\Helpers\LinksHandler;
use App\Models\Permission;
use App\Models\Role;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PermissionController extends Controller implements HasMiddleware
{
    public static function middleware(): array
    {
        return [
            new Middleware('permission:view_permission', only: ['index']),
            new Middleware('permission:create_permission', only: ['create','store']),
            new Middleware('permission:edit_permission', only: ['edit','update','updateStatus']),
            new Middleware('permission:delete_permission', only: ['destroy']),
        ];
    }

    //
    public function index(Request $request) {
        // Get the paginated permissions
        $permissions = Permission::paginate(10);
    
        // Map the permissions to the desired format
        $formattedPermissions = $permissions->select(['key','name','display_name','description']);
    
        // Get the links as an array
        $links = LinksHandler::getLinks($permissions);
    
        return Inertia::render('backend/Pages/Permission/Index', [
            'permissions' => [
                'data' => $formattedPermissions,
                'links' => $links, // Use the custom links array
            ],
            'can' => [
                'create_permission' => $request->user()->hasPermission('create_permission'),
                'edit_permission' => $request->user()->hasPermission('edit_permission'),
                'delete_permission' => $request->user()->hasPermission('delete_permission'),
            ]
        ]);
    }
    
    

    public function create()
    {
        return Inertia::render('backend/Pages/Permission/Create');
    }

    public function store(Request $request)
    {
        // Validate the request data
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:roles,name',
            'display_name' => 'nullable|string|max:255',
            'description' => 'nullable|string|max:255',
        ]);

        // Transform the name to lowercase and replace spaces with underscores
        $name = strtolower(str_replace(' ', '_', $validated['name']));

        // Create the role using the transformed name
        $permission = Permission::create([
            'name' => $name,
            'display_name' => $validated['display_name'],
            'description' => $validated['description'],
        ]);

        $super_admin = Role::where("name", 'super_admin')->first();
        $super_admin->givePermission($permission);

        // Redirect to the roles index with a success message
        return redirect()->route('permissions.index')
            ->with('success', 'Permission created successfully.');
    }

    public function edit($key)
    {
        // Fetch the role by the key
        $permission = Permission::where('key', $key)->firstOrFail();

        // Transform the role into an array if needed, otherwise just pass the model
        $permissionData = [
            'key' => $permission->key,
            'name' => $permission->name,
            'display_name' => $permission->display_name,
            'description' => $permission->description,
        ];

        // Pass the role data to the Inertia view
        return Inertia::render('backend/Pages/Permission/Edit', [
            'permission' => $permissionData,
        ]);
    }


    public function update(Request $request, $key)
    {
        // Validate the incoming request data
        $validatedData = $request->validate([
            'name' => 'required|string|max:255|unique:permissions,name,' . $key . ',key',
            'display_name' => 'nullable|string|max:255',
            'description' => 'nullable|string|max:255',
        ]);

        // Find the role by the key
        $role = Permission::where('key', $key)->firstOrFail();

        // Update the role with the validated data
        $role->update([
            'name' => strtolower(str_replace(' ', '_', $validatedData['name'])),
            'display_name' => $validatedData['display_name'],
            'description' => $validatedData['description'],
        ]);

        // Redirect to the roles index with a success message
        return redirect()->route('permissions.index')
            ->with('success', 'Permission updated successfully.');
    }

    public function destroy($key)
    {
        // Find the role by the key
        $permission = Permission::where('key', $key)->firstOrFail();

        // Delete the role
        $permission->delete();

        // Redirect to the roles index with a success message
        return redirect()->route('permissions.index')
            ->with('success', 'Permission deleted successfully.');
    }

}
