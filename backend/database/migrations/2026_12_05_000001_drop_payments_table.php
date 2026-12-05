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
        Schema::dropIfExists('payments');
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (!Schema::hasTable('payments')) {
            Schema::create('payments', function (Blueprint $table) {
                $table->id();
                $table->foreignId('rental_id')->constrained('rentals')->onDelete('cascade');
                $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
                $table->string('transaction_reference', 100)->unique();
                $table->decimal('amount', 10, 2);
                $table->string('currency', 10)->default('USD');
                $table->string('payment_method', 50)->default('showroom');
                $table->string('card_brand', 50)->nullable();
                $table->string('card_last_four', 4)->nullable();
                $table->string('status', 50)->default('succeeded');
                $table->timestamp('paid_at')->nullable();
                $table->timestamps();
            });
        }
    }
};
