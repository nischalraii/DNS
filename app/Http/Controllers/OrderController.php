<?php

namespace App\Http\Controllers;

use App\Models\Customer;
use App\Models\Order;
use App\Models\OrderHistory;
use App\Models\OrderItem;
use App\Models\OrderStatus;
use App\Models\Payment;
use App\Models\Product;
use App\Models\ShippingAndBilling;
use App\Models\Voucher;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Session;
use Inertia\Inertia;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {

        $status = $request->input('show');
        $startDate = $request->input('startDate');
        $endDate = $request->input('endDate');

        $orders = Order::latest()->paginate(10);
        $formattedOrders = $orders->map(function ($order) {
            return $order->getFormattedData();
        })->toArray();

        if ($status) {
            $filteredOrders = array_values(array_filter($formattedOrders, function ($order) use ($status) {
                return $order['order_status'] == $status;
            }));
        } else {
            $filteredOrders = $formattedOrders;
        }

        if ($startDate && $endDate) {
            $filteredOrders = array_values(array_filter($filteredOrders, function ($order) use ($startDate, $endDate) {
                return $order['created_at'] >= $startDate && $order['created_at'] <= $endDate;
            }));
        }

        return Inertia::render('backend/Pages/Order/Index', [
            'orders' => [
                'data' => $filteredOrders,
                'links' => $orders->links(),
            ],
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        DB::beginTransaction();
        $customer = Auth::guard(name: 'customer')->user();
        $order_status = OrderStatus::where('name', 'pending')->first();
        $cartItems = Customer::getCartProducts();

        if(!isset($request['shippingAddress'])){
            return back()->with('error', 'Shipping address is required for order placement');
        }

        if(!isset($request['billingAddress'])){
            return back()->with('error', 'Billing address is required for order placement');
        }

        $voucher = Voucher::where('code',$request->voucher_code)->where('status',1)->first();

        try {
            if ( $request['shippingAddress']['type'] === $request['billingAddress']['type']) {
                $shipping_and_billing = ShippingAndBilling::create([
                    'full_name' => $request['shippingAddress']['full_name'],
                    'phone_number' => $request['shippingAddress']['phone_number'],
                    'address' => $request['shippingAddress']['address'],
                    'city' => $request['shippingAddress']['city'],
                    'state' => $request['shippingAddress']['state'],
                    'country' => $request['shippingAddress']['country'],
                    'zip_code' => $request['shippingAddress']['zip_code'],
                    'type' => "both",
                ]);

                $payment = Payment::create([
                    'payment_method' => $request->payment['method'],
                    'payment_status' => 'Pending',
                ]);


                $order = Order::create([
                    'customer_id' => $customer->id ?? null,
                    'order_status_id' => $order_status->id,
                    'shipping_id' => $shipping_and_billing->id,
                    'billing_id' => $shipping_and_billing->id,
                    'payment_id' => $payment->id,
                    'voucher_id' => $voucher->id??null,
                ]);
            } else {
                $shipping = ShippingAndBilling::create([
                    'full_name' => $request['shippingAddress']['full_name'],
                    'phone_number' => $request['shippingAddress']['phone_number'],
                    'address' => $request['shippingAddress']['address'],
                    'city' => $request['shippingAddress']['city'],
                    'state' => $request['shippingAddress']['state'],
                    'country' => $request['shippingAddress']['country'],
                    'zip_code' => $request['shippingAddress']['zip_code'],
                    'type' => 'shipping',
                ]);

                $billing = ShippingAndBilling::create([
                    'full_name' => $request['billingAddress']['full_name'],
                    'phone_number' => $request['billingAddress']['phone_number'],
                    'address' => $request['billingAddress']['address'],
                    'city' => $request['billingAddress']['city'],
                    'state' => $request['billingAddress']['state'],
                    'country' => $request['billingAddress']['country'],
                    'zip_code' => $request['billingAddress']['zip_code'],
                    'type' => 'billing',
                ]);

                $payment = Payment::create([
                    'payment_method' => $request->payment['method'],
                    'payment_status' => 'Pending',
                ]);

                $order = Order::create([
                    'customer_id' => $customer->id ?? null,
                    'order_status_id' => $order_status->id,
                    'shipping_id' => $shipping->id,
                    'billing_id' => $billing->id,
                    'payment_id' => $payment->id,
                ]);
            }

            OrderHistory::create([
                'order_id' => $order->id,
                'order_status_id' => $order_status->id,
            ]);

            foreach ($cartItems as $item) {
                $product = Product::find($item['product_id']);
                $color = $product->colors->where('name', $item['color'])->first();
                $size = $product->sizes->where('name', $item['size'])->first();

                $stock = $product->stockData->where('color_id', $color?->id)->where('size_id', $size?->id)->first() ?? $product->stockData->first();

                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['product_id'],
                    'stock_id' => $stock->id,
                    'quantity' => $item['quantity'],
                    'unit_price' => $stock->price - ($stock->price * $product->discount_percent) / 100,
                ]);

                $stock->update([
                    'quantity' => $stock->quantity - $item['quantity'],
                ]);
            }

            if ($customer) {
                $customer->cartProducts->map(function ($item) {
                    $item->delete();
                });
                Session::put('cart', []);
            } else {
                Session::put('cart', []);
            }

            DB::commit();
            return redirect(route('orderSuccess'))->with('success', 'Order placed successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            dd($e);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show($order_number)
    {
        //
        $order = Order::where('order_number', $order_number)->with('customer')->with('orderItems')->with('orderItems.product')->first();
        $formatted = $order->getFormattedData();
        $order_statuses = OrderStatus::all();
        $order_histories = OrderHistory::getOrderHistoriesWithDetails($order->id);
        $payment_information = Payment::find($order->payment_id);
        $billing_information = ShippingAndBilling::find($order->billing_id);
        $shipping_information = ShippingAndBilling::find($order->shipping_id);

        $date_datas = [
            "Placed On" => $order->created_at,
            $order_histories->last()["order_status_name"] . ' On' => $order_histories->last()['created_at'],
            // $payment_information->payment_status . ' On' => $payment_information->updated_at,
        ];
        
        return Inertia::render('backend/Pages/Order/Show', [
            'order' => $formatted,
            'order_statuses' => $order_statuses,
            'order_histories' => $order_histories,
            'payment_information' => $payment_information,
            'billing_information' => $billing_information,
            'shipping_information' => $shipping_information,
            'date_datas' => $date_datas,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Order $order)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $order_number)
    {
        // Validate the request
        $request->validate([
            'order_status' => 'nullable|exists:order_statuses,id',
            'payment_status' => 'nullable|in:Pending,Completed', // Adjust values based on your enum or model
        ]);

        $order = Order::where('order_number', $order_number)->first();
        if (!$order) {
            return back()->withErrors(['error' => 'Order not found.']);
        }

        try {
            DB::beginTransaction();

            if ($request->filled('order_status')) {
                $order->update(['order_status_id' => $request->order_status]);
                OrderHistory::create([
                    'order_id' => $order->id,
                    'order_status_id' => $request->order_status,
                ]);
            }

            if ($request->filled('payment_status')) {
                // Normalize the payment status
                $normalizedStatus = ucfirst(strtolower($request->payment_status));

                if (in_array($normalizedStatus, ['Pending', 'Completed'])) {
                    if ($order->payment) {
                        $order->payment->update(['payment_status' => $normalizedStatus]);
                    } else {
                        return back()->withErrors(['error' => 'No payment record associated with this order.']);
                    }
                } else {
                    return back()->withErrors(['error' => 'Invalid payment status provided.']);
                }
            }
            DB::commit();

            return back()->with('success', 'Status updated successfully.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->withErrors(['error' => 'Failed to update status. Please try again.']);
        }
    }

    public function cancelOrder(Request $request, $order_number)
    {
        $user = $request->user();
        $order = Order::where('order_number', $order_number)->where('customer_id',$user->id)->first();
        if ($order) {
            $cancel_status = OrderStatus::where('display_name', "Cancelled")->first();
            $order->update([
                'order_status_id' => $cancel_status->id,
            ]);
            $order->save();

            $new_history = OrderHistory::updateOrCreate([
                'order_id' => $order->id,
                'order_status_id' => $cancel_status->id,
            ], [
                'order_id' => $order->id,
                'order_status_id' => $cancel_status->id,
            ]);

            // if ($new_history) {
            //     Notification::send(User::all(), new OrderDeliveryStatusChange($order->order_number, $cancel_status->display_name));
            // }

            return redirect()->route('allOrders')->with('success', 'Order has been cancelled successfully.');
        } else {
            return back()->with('error', 'Order Not Found.');
        }
    }


    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Order $order)
    {
        //
    }
}
