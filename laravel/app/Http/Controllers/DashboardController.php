<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Support\Facades\Http;
use App\Models\Reservoir;
use App\Services\BmkgService;

class DashboardController extends Controller
{
    public function index()
    {
        $reservoir = [
            'name' => 'Waduk Pacal',
            'capacity_max' => 100,
            'current_volume' => 70,
        ];

        $forecast = [];

        $recommendation = "Monitoring Normal";

        $prediction = null;

        try {
            $response = Http::timeout(5)
                ->acceptJson()
                ->asJson()
                ->post('http://127.0.0.1:8001/predict', [
                    'rainfall' => 20,
                    'humidity' => 75,
                    'temperature' => 30,
                    'inflow' => 120,
                    'outflow' => 80,
                    'current_volume' => 70,
                ]);

            if ($response->successful()) {
                $prediction = $response->json()['predicted_volume'] ?? null;
            }

        } catch (\Exception $e) {
            $prediction = null;
        }

        return Inertia::render('Dashboard', [
            'reservoir' => $reservoir,
            'forecast' => $forecast,
            'recommendation' => $recommendation,
            'predictedVolume' => $prediction
        ]);
    }
}