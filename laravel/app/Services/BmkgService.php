<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;

class BmkgService
{
    public function getForecast(string $adm4)
    {
        $response = Http::get("https://api.bmkg.go.id/publik/prakiraan-cuaca?adm4={$adm4}");

        if ($response->failed()) {
            return null;
        }

        $data = $response->json();

        return collect($data['data'][0]['cuaca'] ?? [])
            ->flatten(1)
            ->map(function ($item) {
                return [
                    'forecast_time' => $item['local_datetime'],
                    'temperature'   => $item['t'],
                    'humidity'      => $item['hu'],
                    'wind_speed'    => $item['ws'],
                    'cloud_cover'   => $item['tcc'],
                    'weather_desc'  => $item['weather_desc'],
                ];
            });
    }
}