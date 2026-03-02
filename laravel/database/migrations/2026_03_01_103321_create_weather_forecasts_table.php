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
    Schema::create('weather_forecasts', function (Blueprint $table) {
        $table->id();
        $table->foreignId('reservoir_id')->constrained()->cascadeOnDelete();
        $table->dateTime('forecast_time');
        $table->float('temperature');
        $table->float('humidity');
        $table->float('wind_speed');
        $table->integer('cloud_cover');
        $table->string('weather_desc');
        $table->timestamps();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('weather_forecasts');
    }
};
