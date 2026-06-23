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
        Schema::create('menu_items', function (Blueprint $table) {

            $table->id();
            $table->string('name');               // Name of the menu item
            $table->string('url')->nullable();                // URL for the menu item
            $table->foreignId('parent_id')         // Nullable parent ID for nested menu items
                ->nullable()
                ->constrained('menu_items')
                ->onDelete('cascade');
            $table->integer('order')->nullable()->default(1); // Order of the menu item
            $table->enum('type', ['link', 'category', 'sub_category'])->nullable(); // Type of menu item
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('menu_items');
    }
};
