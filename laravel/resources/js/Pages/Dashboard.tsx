import { Head } from '@inertiajs/react';
import { useEffect } from 'react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

interface Reservoir {
    name: string;
    capacity_max: number;
    current_volume?: number;
}

interface Forecast {
    forecast_time: string;
    temperature: number;
    humidity: number;
    wind_speed: number;
    cloud_cover: number;
    weather_desc: string;
}

interface Props {
    reservoir: Reservoir;
    forecast: Forecast[];
    recommendation: string;
    predictedVolume?: number;
    riskLevel?: string;
    featureImportance?: Record<string, number>;
}

export default function Dashboard({
    reservoir,
    forecast,
    recommendation,
    predictedVolume,
    riskLevel,
    featureImportance,
}: Props) {

    const currentPercent =
        reservoir.current_volume && reservoir.capacity_max
            ? ((reservoir.current_volume / reservoir.capacity_max) * 100).toFixed(1)
            : 0;

    const predictedPercent =
        predictedVolume && reservoir.capacity_max
            ? ((predictedVolume / reservoir.capacity_max) * 100).toFixed(1)
            : null;

    // Risk color mapping
    const riskColor =
        riskLevel === "Bahaya"
            ? "bg-red-500"
            : riskLevel === "Siaga"
            ? "bg-yellow-500"
            : "bg-emerald-500";

    // Volume comparison chart
    const volumeChartData = {
        labels: ["Current", "Predicted"],
        datasets: [
            {
                label: "Volume (m³)",
                data: [
                    reservoir.current_volume ?? 0,
                    predictedVolume ?? 0,
                ],
            },
        ],
    };

    // Feature importance chart
    const fiChartData = {
        labels: featureImportance ? Object.keys(featureImportance) : [],
        datasets: [
            {
                label: "Feature Importance",
                data: featureImportance
                    ? Object.values(featureImportance)
                    : [],
            },
        ],
    };

    // Auto refresh tiap 10 menit
    useEffect(() => {
        const interval = setInterval(() => {
            window.location.reload();
        }, 600000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-10">
            <Head title="Reservoir Stress Index" />

            {/* AI Recommendation */}
            <div className="mb-8 p-6 rounded-2xl shadow-lg bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
                <h2 className="text-xl font-semibold mb-2">AI Recommendation</h2>
                <p className="text-2xl font-bold">{recommendation}</p>
            </div>

            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div>
                    <h1 className="text-4xl font-bold text-slate-800">
                        {reservoir.name}
                    </h1>
                    <p className="text-slate-600 mt-2">
                        AI-Based Reservoir Prediction System (6 Jam ke Depan)
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid md:grid-cols-4 gap-6">

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-sm text-slate-500 mb-2">
                            Kapasitas Maksimum
                        </h3>
                        <p className="text-2xl font-bold text-slate-800">
                            {reservoir.capacity_max.toLocaleString()} m³
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-sm text-slate-500 mb-2">
                            Volume Saat Ini
                        </h3>
                        <p className="text-2xl font-bold text-slate-800">
                            {reservoir.current_volume ?? 0} m³
                        </p>
                        <p className="text-sm text-slate-500 mt-1">
                            {currentPercent}% dari kapasitas
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-sm text-slate-500 mb-2">
                            Prediksi Volume (6 Jam)
                        </h3>
                        <p className="text-2xl font-bold text-indigo-600">
                            {predictedVolume ?? "-"} m³
                        </p>
                        {predictedPercent && (
                            <p className="text-sm text-slate-500 mt-1">
                                {predictedPercent}% dari kapasitas
                            </p>
                        )}
                    </div>

                    <div className={`rounded-2xl shadow p-6 text-white ${riskColor}`}>
                        <h3 className="text-sm opacity-90 mb-2">
                            Status Risiko
                        </h3>
                        <p className="text-2xl font-bold">
                            {riskLevel ?? "Aman"}
                        </p>
                    </div>

                </div>

                {/* Charts */}
                <div className="grid md:grid-cols-2 gap-6">

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-lg font-semibold mb-4">
                            Perbandingan Volume
                        </h3>
                        <Bar data={volumeChartData} />
                    </div>

                    <div className="bg-white rounded-2xl shadow p-6">
                        <h3 className="text-lg font-semibold mb-4">
                            AI Feature Importance
                        </h3>
                        <Bar data={fiChartData} />
                    </div>

                </div>

                {/* Forecast Table */}
                <div className="bg-white rounded-2xl shadow p-6">
                    <h3 className="text-lg font-semibold text-slate-700 mb-4">
                        Prakiraan Cuaca 3 Hari
                    </h3>

                    <div className="overflow-x-auto">
                        <table className="min-w-full text-sm text-left">
                            <thead className="border-b bg-slate-50 text-slate-600">
                                <tr>
                                    <th className="p-3">Waktu</th>
                                    <th className="p-3">Suhu</th>
                                    <th className="p-3">Humidity</th>
                                    <th className="p-3">Awan</th>
                                    <th className="p-3">Angin</th>
                                    <th className="p-3">Kondisi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {forecast?.map((item, i) => (
                                    <tr
                                        key={i}
                                        className="border-b hover:bg-slate-50 transition"
                                    >
                                        <td className="p-3">{item.forecast_time}</td>
                                        <td className="p-3">{item.temperature}°C</td>
                                        <td className="p-3">{item.humidity}%</td>
                                        <td className="p-3">{item.cloud_cover}%</td>
                                        <td className="p-3">{item.wind_speed} km/h</td>
                                        <td className="p-3">{item.weather_desc}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

            </div>
        </div>
    );
}