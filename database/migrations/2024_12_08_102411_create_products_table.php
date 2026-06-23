<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->uuid('key');
            $table->string('sku');
            $table->string('name');
            $table->string('slug');
            $table->integer('price');
            $table->text('description')->nullable();
            $table->integer('discount_percent');
            $table->foreignId('category_id')->nullable()->constrained()->cascadeOnDelete();
            $table->foreignId('sub_category_id')->nullable()->constrained()->cascadeOnDelete();
            $table->foreignId('brand_id')->nullable()->constrained()->cascadeOnDelete();
            $table->string('specification')->nullable();
            $table->string('db_product_id')->nullable();
            $table->boolean('has_variant')->default(0);
            $table->boolean('has_multipleImage')->default(0);
            $table->enum('status', ['active','inactive','draft']);

            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
