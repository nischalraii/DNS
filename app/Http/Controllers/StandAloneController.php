<?php

namespace App\Http\Controllers;

use App\Helpers\LinksHandler;
use App\Models\Customer;
use App\Models\Order;
use App\Models\OrderStatus;
use App\Models\Permission;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;

class StandAloneController extends Controller implements HasMiddleware
{
    //
    public static function middleware(): array
    {
        return [
            new Middleware('permission:access_component', only: ['component']),
            new Middleware('permission:access_system_setting', only: ['systemSetting']),
            new Middleware('permission:access_banner', only: ['banner']),
        ];
    }

    public function dashboard(Request $request){
        $pending_id = OrderStatus::where('name', 'pending')->firstOrFail()->id;
        $pending_count = Order::where('order_status_id', $pending_id)->count();

        $shipping_id = OrderStatus::where('name', 'in_transit')->firstOrFail()->id;
        $shipping_count = Order::where('order_status_id', $shipping_id)->count();

        $returned_id = OrderStatus::where('name', 'returned')->firstOrFail()->id;
        $returned_count = Order::where('order_status_id', $returned_id)->count();

        $cancelled_id = OrderStatus::where('name', 'cancelled')->firstOrFail()->id;
        $cancelled_count = Order::where('order_status_id', $cancelled_id)->count();

        $orders = Order::latest()->paginate(10);
        $formattedOrders = $orders->map(function ($order) {
            return $order->getFormattedData();
        })->toArray();

        $links = LinksHandler::getLinks($orders);

        return Inertia::render('backend/Pages/StandAlone/Dashboard', [
            'pending_count' => $pending_count,
            'shipping_count' => $shipping_count,
            'returned_count' => $returned_count,
            'cancelled_count' => $cancelled_count,
            'orders' => [
                'data' => $formattedOrders,
                'links' => $links,
            ],
            'can' => [
                'view_order' => $request->user()->hasPermission('view_order'),
            ]
        ]);
    }

    public function component(){
        return Inertia::render('backend/Pages/StandAlone/Component');
    }

    public function systemSetting(){
        $role_count = Role::count();
        $permission_count =Permission::count();
        $user_count = User::count();
        $customer_count = Customer::count();

        return Inertia::render('backend/Pages/StandAlone/SystemSettings',[
            'role_count' => $role_count,
            'permission_count' => $permission_count,
            'user_count' => $user_count,
            'customer_count' => $customer_count,
        ]);
    }

    public function banner(){
        return Inertia::render('backend/Pages/StandAlone/Banner');
    }
}
