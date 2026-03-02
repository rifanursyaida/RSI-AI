<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Reservoir extends Model
{
    protected $fillable = [
        'name',
        'location_code',
        'capacity_max',
        'current_volume',
    ];

    public function forecasts()
    {
        return $this->hasMany(WeatherForecast::class);
    }
}