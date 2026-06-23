<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $permissions = [
            // products
            [
                'name' => 'create_product',
                'display_name' => 'Create Product',
                'description' => 'Permission to create new products',
            ],
            [
                'name' => 'view_product',
                'display_name' => 'View Product',
                'description' => 'Permission to view product details',
            ],
            [
                'name' => 'edit_product',
                'display_name' => 'Edit Product',
                'description' => 'Permission to edit product details',
            ],
            [
                'name' => 'delete_product',
                'display_name' => 'Delete Product',
                'description' => 'Permission to delete products',
            ],

            //orders
            [
                'name' => 'view_order',
                'display_name' => 'View Order',
                'description' => 'Permission to view product details',
            ],
            [
                'name' => 'edit_order',
                'display_name' => 'Edit Order',
                'description' => 'Permission to edit product details',
            ],

            //category
            [
                'name' => 'create_category',
                'display_name' => 'Create Category',
                'description' => 'Permission to create a new category',
            ],
            [
                'name' => 'view_category',
                'display_name' => 'View Category',
                'description' => 'Permission to view category details',
            ],
            [
                'name' => 'edit_category',
                'display_name' => 'Edit Category',
                'description' => 'Permission to edit category details',
            ],
            [
                'name' => 'delete_category',
                'display_name' => 'Delete Category',
                'description' => 'Permission to delete a category',
            ],

            //sub-category

            [
                'name' => 'create_sub_category',
                'display_name' => 'Create Subcategory',
                'description' => 'Permission to create a new subcategory',
            ],
            [
                'name' => 'view_sub_category',
                'display_name' => 'View Subcategory',
                'description' => 'Permission to view subcategory details',
            ],
            [
                'name' => 'edit_sub_category',
                'display_name' => 'Edit Subcategory',
                'description' => 'Permission to edit subcategory details',
            ],
            [
                'name' => 'delete_sub_category',
                'display_name' => 'Delete Subcategory',
                'description' => 'Permission to delete a subcategory',
            ],

            //brand

            [
                'name' => 'create_brand',
                'display_name' => 'Create Brand',
                'description' => 'Permission to create a new brand',
            ],
            [
                'name' => 'view_brand',
                'display_name' => 'View Brand',
                'description' => 'Permission to view brand details',
            ],
            [
                'name' => 'edit_brand',
                'display_name' => 'Edit Brand',
                'description' => 'Permission to edit brand details',
            ],
            [
                'name' => 'delete_brand',
                'display_name' => 'Delete Brand',
                'description' => 'Permission to delete a brand',
            ],

            // Collection Banner Permissions
            [
                'name' => 'create_collection_banner',
                'display_name' => 'Create Collection Banner',
                'description' => 'Permission to create a new collection banner',
            ],
            [
                'name' => 'view_collection_banner',
                'display_name' => 'View Collection Banner',
                'description' => 'Permission to view collection banner details',
            ],
            [
                'name' => 'edit_collection_banner',
                'display_name' => 'Edit Collection Banner',
                'description' => 'Permission to edit collection banner details',
            ],
            [
                'name' => 'delete_collection_banner',
                'display_name' => 'Delete Collection Banner',
                'description' => 'Permission to delete a collection banner',
            ],

            // Promotion Banner Permissions
            [
                'name' => 'create_promotion_banner',
                'display_name' => 'Create Promotion Banner',
                'description' => 'Permission to create a new promotion banner',
            ],
            [
                'name' => 'view_promotion_banner',
                'display_name' => 'View Promotion Banner',
                'description' => 'Permission to view promotion banner details',
            ],
            [
                'name' => 'edit_promotion_banner',
                'display_name' => 'Edit Promotion Banner',
                'description' => 'Permission to edit promotion banner details',
            ],
            [
                'name' => 'delete_promotion_banner',
                'display_name' => 'Delete Promotion Banner',
                'description' => 'Permission to delete a promotion banner',
            ],

            // Advertisement Banner Permissions
            [
                'name' => 'create_advertisement_banner',
                'display_name' => 'Create Advertisement Banner',
                'description' => 'Permission to create a new advertisement banner',
            ],
            [
                'name' => 'view_advertisement_banner',
                'display_name' => 'View Advertisement Banner',
                'description' => 'Permission to view advertisement banner details',
            ],
            [
                'name' => 'edit_advertisement_banner',
                'display_name' => 'Edit Advertisement Banner',
                'description' => 'Permission to edit advertisement banner details',
            ],
            [
                'name' => 'delete_advertisement_banner',
                'display_name' => 'Delete Advertisement Banner',
                'description' => 'Permission to delete an advertisement banner',
            ],

            // Privacy Policy Permissions
            [
                'name' => 'edit_privacy_policy',
                'display_name' => 'Edit Privacy Policy',
                'description' => 'Permission to edit privacy policy details',
            ],

            // Return Policy Permissions
            [
                'name' => 'edit_return_policy',
                'display_name' => 'Edit Return Policy',
                'description' => 'Permission to edit return policy details',
            ],

            // Terms and Condition Permissions
            [
                'name' => 'edit_terms_and_condition',
                'display_name' => 'Edit Terms and Condition',
                'description' => 'Permission to edit terms and condition details',
            ],

            // FAQ Permissions
            [
                'name' => 'create_faq',
                'display_name' => 'Create FAQ',
                'description' => 'Permission to create a new FAQ',
            ],
            [
                'name' => 'edit_faq',
                'display_name' => 'Edit FAQ',
                'description' => 'Permission to edit FAQ details',
            ],
            [
                'name' => 'delete_faq',
                'display_name' => 'Delete FAQ',
                'description' => 'Permission to delete an FAQ',
            ],

            // Section Permissions
            [
                'name' => 'create_section',
                'display_name' => 'Create Section',
                'description' => 'Permission to create a new section',
            ],
            [
                'name' => 'view_section',
                'display_name' => 'View Section',
                'description' => 'Permission to view section details',
            ],
            [
                'name' => 'edit_section',
                'display_name' => 'Edit Section',
                'description' => 'Permission to edit section details',
            ],
            [
                'name' => 'delete_section',
                'display_name' => 'Delete Section',
                'description' => 'Permission to delete a section',
            ],

            // Slider Permissions
            [
                'name' => 'create_slider',
                'display_name' => 'Create Slider',
                'description' => 'Permission to create a new slider',
            ],
            [
                'name' => 'view_slider',
                'display_name' => 'View Slider',
                'description' => 'Permission to view slider details',
            ],
            [
                'name' => 'edit_slider',
                'display_name' => 'Edit Slider',
                'description' => 'Permission to edit slider details',
            ],
            [
                'name' => 'delete_slider',
                'display_name' => 'Delete Slider',
                'description' => 'Permission to delete a slider',
            ],

            // // Newsletter Permissions
            // [
            //     'name' => 'create_newsletter',
            //     'display_name' => 'Create Newsletter',
            //     'description' => 'Permission to create a new newsletter',
            // ],
            // [
            //     'name' => 'view_newsletter',
            //     'display_name' => 'View Newsletter',
            //     'description' => 'Permission to view newsletter details',
            // ],
            // [
            //     'name' => 'edit_newsletter',
            //     'display_name' => 'Edit Newsletter',
            //     'description' => 'Permission to edit newsletter details',
            // ],
            // [
            //     'name' => 'delete_newsletter',
            //     'display_name' => 'Delete Newsletter',
            //     'description' => 'Permission to delete a newsletter',
            // ],

            // // Message Permissions
            // [
            //     'name' => 'create_message',
            //     'display_name' => 'Create Message',
            //     'description' => 'Permission to create a new message',
            // ],
            // [
            //     'name' => 'view_message',
            //     'display_name' => 'View Message',
            //     'description' => 'Permission to view message details',
            // ],
            // [
            //     'name' => 'edit_message',
            //     'display_name' => 'Edit Message',
            //     'description' => 'Permission to edit message details',
            // ],
            // [
            //     'name' => 'delete_message',
            //     'display_name' => 'Delete Message',
            //     'description' => 'Permission to delete a message',
            // ],

            // User Role Permissions
            [
                'name' => 'view_user',
                'display_name' => 'View User',
                'description' => 'Permission to view user',
            ],
            [
                'name' => 'create_user',
                'display_name' => 'Create User',
                'description' => 'Permission to create user',
            ],
            [
                'name' => 'edit_user',
                'display_name' => 'Edit User',
                'description' => 'Permission to edit user ',
            ],
            [
                'name' => 'delete_user',
                'display_name' => 'Delete User',
                'description' => 'Permission to delete user ',
            ],

            //Role Permissions
            [
                'name' => 'create_role',
                'display_name' => 'Create Role',
                'description' => 'Permission to create a new role',
            ],
            [
                'name' => 'view_role',
                'display_name' => 'View Role',
                'description' => 'Permission to view role details',
            ],
            [
                'name' => 'edit_role',
                'display_name' => 'Edit Role',
                'description' => 'Permission to edit role details',
            ],
            [
                'name' => 'delete_role',
                'display_name' => 'Delete Role',
                'description' => 'Permission to delete a role',
            ],

            //Permission Permissions

            [
                'name' => 'create_permission',
                'display_name' => 'Create Permission',
                'description' => 'Permission to create a new permission',
            ],
            [
                'name' => 'view_permission',
                'display_name' => 'View Permission',
                'description' => 'Permission to view permission details',
            ],
            [
                'name' => 'edit_permission',
                'display_name' => 'Edit Permission',
                'description' => 'Permission to edit permission details',
            ],
            [
                'name' => 'delete_permission',
                'display_name' => 'Delete Permission',
                'description' => 'Permission to delete a permission',
            ],

            //Customer Role Permission
            [
                'name' => 'view_customer',
                'display_name' => 'View Customer',
                'description' => 'Permission to view customer roles',
            ],
            [
                'name' => 'edit_customer',
                'display_name' => 'Edit Customer',
                'description' => 'Permission to edit customer role',
            ],
            // //Order Status Permission
            // [
            //     'name' => 'create_order_status',
            //     'display_name' => 'Create Order Status',
            //     'description' => 'Permission to create order status',
            // ],
            // [
            //     'name' => 'view_order_status',
            //     'display_name' => 'View Order Status',
            //     'description' => 'Permission to view order status',
            // ],
            // [
            //     'name' => 'edit_order_status',
            //     'display_name' => 'Edit Order Status',
            //     'description' => 'Permission to edit order status',
            // ],
            // [
            //     'name' => 'delete_order_status',
            //     'display_name' => 'Delete Order Status',
            //     'description' => 'Permission to delete order status',
            // ],


            //Menu Item Permissions
            [
                'name' => 'create_menu',
                'display_name' => 'Create Menu',
                'description' => 'Permission to create menu',
            ],
            [
                'name' => 'edit_menu',
                'display_name' => 'Edit Menu',
                'description' => 'Permission to edit menu',
            ],
            [
                'name' => 'delete_menu',
                'display_name' => 'Delete Menu',
                'description' => 'Permission to delete menu',
            ],

            //About Us Permissions
            [
                'name' => 'edit_about_us',
                'display_name' => 'Edit About Us',
                'description' => 'Permission to edit about us',
            ],

            // Footer Permissions
            [
                'name' => 'view_footer',
                'display_name' => 'View Footer',
                'description' => 'Permission to view footer',
            ],
            [
                'name' => 'edit_footer',
                'display_name' => 'Edit Footer',
                'description' => 'Permission to edit footer',
            ],

            // Contact Info Permissions
            [
                'name' => 'edit_contact_info',
                'display_name' => 'Edit Contact Info',
                'description' => 'Permission to view contact',
            ],
            
            // Trashed Product Permissions
            [
                'name' => 'restore_trashed_product',
                'display_name' => 'Restore Trashed Product',
            ],
            [
                'name' => 'delete_trashed_product',
                'display_name' => 'Delete Trashed Product',
            ],

           // 

             //access for sidebar
             [
                'name' => 'access_system_setting',
                'display_name' => 'Access System Settings',
            ],
            [
                'name' => 'access_order',
                'display_name' => 'Access Orders',
            ],
            [
                'name' => 'access_component',
                'display_name' => 'Access Component',
            ],
            [
                'name' => 'access_product',
                'display_name' => 'Access Product',
            ],
            [
                'name' => 'access_banner',
                'display_name' => 'Access Banner',
            ],
            [
                'name' => 'access_page',
                'display_name' => 'Access Pages',
            ],
            [
                'name' => 'access_slider',
                'display_name' => 'Access Sliders',
            ],
            [
                'name' => 'access_section',
                'display_name' => 'Access Sections',
            ],
            [
                'name' => 'access_menu',
                'display_name' => 'Access Menus',
            ],
            [
                'name' => 'access_newsletter',
                'display_name' => 'Access NewsLetter',
            ],
            [
                'name' => 'access_message',
                'display_name' => 'Access Messages',
            ],
            [
                'name' => 'access_about_us',
                'display_name' => 'Access About Us',
            ],
            [
                'name' => 'access_footer',
                'display_name' => 'Access Footer',
            ],
            [
                'name' => 'access_privacy_policy',
                'display_name' => 'Access Privacy Policy',
            ],
            [
                'name' => 'access_return_policy',
                'display_name' => 'Access Return Policy',
            ],
            [
                'name' => 'access_terms_and_condition',
                'display_name' => 'Access Terms And Condition',
            ],
            [
                'name' => 'access_faq',
                'display_name' => 'Access FAQ',
            ],
            [
                'name' => 'access_trashed_product',
                'display_name' => 'Access Trashed Product',
            ],
            [
                'name' => 'access_review',
                'display_name' => 'Access Review',
            ],
            

        ];

        // Loop through and create each permission
        foreach ($permissions as $item) {
            $permission = Permission::create($item);

            $super_admin = Role::where('name', 'super_admin')->first();
            
            $super_admin->givePermission($permission);
        }
    }
}
