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
        // 1. Add payment tracking columns to rentals table if missing
        if (Schema::hasTable('rentals')) {
            Schema::table('rentals', function (Blueprint $table) {
                if (!Schema::hasColumn('rentals', 'payment_status')) {
                    $table->string('payment_status', 50)->default('unpaid')->after('status');
                }
                if (!Schema::hasColumn('rentals', 'payment_method')) {
                    $table->string('payment_method', 50)->nullable()->after('payment_status');
                }
                if (!Schema::hasColumn('rentals', 'transaction_id')) {
                    $table->string('transaction_id', 100)->nullable()->after('payment_method');
                }
                if (!Schema::hasColumn('rentals', 'paid_at')) {
                    $table->timestamp('paid_at')->nullable()->after('transaction_id');
                }
            });
        }

        // 2. Create payments table
        if (!Schema::hasTable('payments')) {
            Schema::create('payments', function (Blueprint $table) {
                $table->id();
                $table->foreignId('rental_id')->constrained('rentals')->onDelete('cascade');
                $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
                $table->string('transaction_reference', 100)->unique();
                $table->decimal('amount', 10, 2);
                $table->string('currency', 10)->default('USD');
                $table->string('payment_method', 50)->default('card');
                $table->string('card_brand', 50)->nullable();
                $table->string('card_last_four', 10)->nullable();
                $table->string('status', 50)->default('succeeded');
                $table->timestamp('paid_at')->nullable();
                $table->timestamps();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');

        if (Schema::hasTable('rentals')) {
            Schema::table('rentals', function (Blueprint $table) {
                $columns = [];
                if (Schema::hasColumn('rentals', 'payment_status')) $columns[] = 'payment_status';
                if (Schema::hasColumn('rentals', 'payment_method')) $columns[] = 'payment_method';
                if (Schema::hasColumn('rentals', 'transaction_id')) $columns[] = 'transaction_id';
                if (Schema::hasColumn('rentals', 'paid_at')) $columns[] = 'paid_at';
                if (!empty($columns)) {
                    $table->dropColumn($columns);
                }
            });
        }
    }
};
