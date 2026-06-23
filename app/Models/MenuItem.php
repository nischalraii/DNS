<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MenuItem extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'url', 'parent_id', 'order', 'type'];

    // Define the relationship to get the children of the menu item
    public function children()
    {
        return $this->hasMany(MenuItem::class, 'parent_id');
    }

    // Recursive function to get all descendants in a flat array
    public function allDescendants()
    {
        $descendants = [];

        $children = $this->children;

        // Add current children to the descendants array
        foreach ($children as $child) {
            $descendants[] = $child;
            // Recursively add each child's children
            $descendants = array_merge($descendants, $child->allDescendants());
        }

        return $descendants;
    }

    // Define the relationship to get the parent of the menu item (if any)
    public function parent()
    {
        return $this->belongsTo(MenuItem::class, 'parent_id');
    }

    public static function getMenuData()
    {
        // Step 1: Retrieve all menu data
        $menus = MenuItem::all();

        // Step 2: Group menus by parent_id
        $groupedMenus = $menus->groupBy('parent_id');

        // Step 3: Recursively build the hierarchical structure
        $formattedMenus = self::buildMenuTree($groupedMenus, null);

        // Return just the data array, not the response object
        return $formattedMenus;
    }

    private static function buildMenuTree($groupedMenus, $parentId = null)
    {
        // Step 4: Get the menus for the current parent_id
        $menus = $groupedMenus->get($parentId, collect());

        // Step 5: Sort the menus by 'order'
        $menus = $menus->sortBy('order');

        // Step 6: Recursively process children for each menu
        return $menus->map(function ($menu) use ($groupedMenus) {
            // For each menu, add the 'children' key with nested children
            $menu->children = self::buildMenuTree($groupedMenus, $menu->id);
            return $menu;
        })->values(); // Reset the keys for the final array structure
    }
}
