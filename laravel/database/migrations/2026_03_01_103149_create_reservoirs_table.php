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
    Schema::create('reservoirs', function (Blueprint $table) {
        $table->id();
        $table->string('name');
        $table->string('location_code'); // kode wilayah adm4 BMKG
        $table->float('capacity_max');   // kapasitas maksimal (m3)
        $table->float('current_volume')->nullable();
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('reservoirs');
    }
};
