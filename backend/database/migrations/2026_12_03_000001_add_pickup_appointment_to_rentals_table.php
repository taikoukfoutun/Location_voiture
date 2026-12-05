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
        if (Schema::hasTable('rentals')) {
            Schema::table('rentals', function (Blueprint $table) {
                if (!Schema::hasColumn('rentals', 'pickup_appointment')) {
                    $table->string('pickup_appointment', 120)->nullable()->after('pickup_location');
                }
                if (!Schema::hasColumn('rentals', 'approved_at')) {
                    $table->timestamp('approved_at')->nullable()->after('admin_message');
                }
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (Schema::hasTable('rentals')) {
            Schema::table('rentals', function (Blueprint $table) {
                $cols = [];
                if (Schema::hasColumn('rentals', 'pickup_appointment')) {
                    $cols[] = 'pickup_appointment';
                }
                if (Schema::hasColumn('rentals', 'approved_at')) {
                    $cols[] = 'approved_at';
                }
                if (!empty($cols)) {
                    $table->dropColumn($cols);
                }
            });
        }
    }
};
