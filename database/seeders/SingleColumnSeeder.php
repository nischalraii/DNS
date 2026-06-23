<?php

namespace Database\Seeders;

use App\Models\SingleColumn;
use Illuminate\Database\Seeder;

class SingleColumnSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        SingleColumn::create([
            'type' => 'privacy',
            'content' => <<<HTML
<h2 style="text-align: center;"><strong>Privacy Policies</strong></h2>
<br>
<h3 style="text-align: justify;">WELCOME TO SHELLA’S PRIVACY POLICY</h3>
<br>
<ul>
    <li style="text-align: justify;">Complimentary ground shipping within 1 to 7 business days</li>
    <li style="text-align: justify;">In-store collection available within 1 to 7 business days</li>
    <li style="text-align: justify;">Next-day and Express delivery options also available</li>
    <li style="text-align: justify;">Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items</li>
    <li style="text-align: justify;">See the delivery FAQs for details on shipping methods, costs and delivery times</li>
</ul>
<br>
<h3 style="text-align: justify;">THE TYPE OF PERSONAL INFORMATION WE COLLECT</h3>
<br>
<ul>
    <li style="text-align: justify;">Credit Card: Visa, MasterCard, Discover, American Express, JCB, Visa Electron. The total will be charged to your card when the order is shipped.</li>
    <li style="text-align: justify;">Shella features a Fast Checkout option, allowing you to securely save your credit card details so that you don't have to re-enter them for future purchases.</li>
    <li style="text-align: justify;">PayPal: Shop easily online without having to enter your credit card details on the website. Your account will be charged once the order is completed. To register for a PayPal account, visit the website paypal.com.</li>
</ul>
<br>
<h3 style="text-align: justify;">HOW WE COLLECT PERSONAL INFORMATION</h3>
<br>
<p style="text-align: justify;">Items returned within 14 days of their original shipment date in same as new condition will be eligible for a full refund or store credit. Refunds will be charged back to the original form of payment used for purchase. Customer is responsible for shipping charges when making returns and shipping/handling fees of original purchase are non-refundable.</p>
HTML,
        ]);

        SingleColumn::create([
            'type' => 'terms',
            'content' => <<<HTML
<h2 style="text-align: center;"><strong>Terms &amp; Conditions</strong></h2>
<br>
<h3 style="text-align: justify;">TERMS AND CONDITIONS OVERVIEW</h3>
<br>
<p style="text-align: justify;">This website is operated by Shella. Throughout the site, the terms “we”, “us” and “our” refer to Shella. Shella offers this website, including all information, tools and services available from this site to you, the user, conditioned upon your acceptance of all terms, conditions, policies, and notices stated here.</p>
<br>
<h3 style="text-align: justify;">ONLINE STORE TERMS</h3>
<br>
<ul>
    <li style="text-align: justify;">By agreeing to these Terms of Service, you represent that you are at least the age of majority in your state or province of residence, or that you are the age of majority in your state or province of residence and you have given us your consent to allow any of your minor dependents to use this site.</li>
    <li style="text-align: justify;">You may not use our products for any illegal or unauthorized purpose nor may you, in the use of the Service, violate any laws in your jurisdiction (including but not limited to copyright laws).</li>
    <li style="text-align: justify;">You must not transmit any worms or viruses or any code of a destructive nature.</li>
</ul>
<br>
<h3 style="text-align: justify;">GENERAL CONDITIONS</h3>
<br>
<p style="text-align: justify;">We reserve the right to refuse service to anyone for any reason at any time.</p>
<p style="text-align: justify;">You understand that your content (not including credit card information), may be transferred unencrypted and involve (a) transmissions over various networks; and (b) changes to conform and adapt to technical requirements of connecting networks or devices. Credit card information is always encrypted during transfer over networks.</p>
<p><br></p>
HTML,
        ]);

        SingleColumn::create([
            'type' => 'return',
            'content' => <<<HTML
<h2 style="text-align: center;"><strong>Return Policies</strong></h2>
<br>
<h3 style="text-align: justify;">WELCOME TO SHELLA’S PRIVACY POLICY</h3>
<br>
<ul>
    <li style="text-align: justify;">Complimentary ground shipping within 1 to 7 business days</li>
    <li style="text-align: justify;">In-store collection available within 1 to 7 business days</li>
    <li style="text-align: justify;">Next-day and Express delivery options also available</li>
    <li style="text-align: justify;">Purchases are delivered in an orange box tied with a Bolduc ribbon, with the exception of certain items</li>
    <li style="text-align: justify;">See the delivery FAQs for details on shipping methods, costs, and delivery times</li>
</ul>
<br>
<h3 style="text-align: justify;">THE TYPE OF PERSONAL INFORMATION WE COLLECT</h3>
<br>
<ul>
    <li style="text-align: justify;">Credit Card: Visa, MasterCard, Discover, American Express, JCB, Visa Electron. The total will be charged to your card when the order is shipped.</li>
    <li style="text-align: justify;">Shella features a Fast Checkout option, allowing you to securely save your credit card details so that you don't have to re-enter them for future purchases.</li>
    <li style="text-align: justify;">PayPal: Shop easily online without having to enter your credit card details on the website. Your account will be charged once the order is completed. To register for a PayPal account, visit the website paypal.com.</li>
</ul>
<br>
<h3 style="text-align: justify;">HOW WE COLLECT PERSONAL INFORMATION</h3>
<br>
<p style="text-align: justify;">Items returned within 14 days of their original shipment date in same as new condition will be eligible for a full refund or store credit. Refunds will be charged back to the original form of payment used for purchase. Customer is responsible for shipping charges when making returns and shipping/handling fees of original purchase are non-refundable.</p>
HTML,
        ]);
    }
}
