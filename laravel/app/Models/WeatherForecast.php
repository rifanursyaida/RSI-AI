<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class WeatherForecast extends Model
{
    public function reservoir()
{
    return $this->belongsTo(Reservoir::class);
}
}
