import { Heart, MapPin, Thermometer, Droplets } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleFavorite } from '../store/slices/favoritesSlice';
import { getAqiBand } from '../utils/aqi';

export default function AQICard({ bundle, compact = false }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.cities);
  const isFavorite = favorites.some((city) => city.name === bundle.city.name);
  const band = getAqiBand(bundle.aqiValue);
  const ringAngle = Math.min(360, Math.max(18, (bundle.aqiValue / 220) * 360));

  return (
    <article className="panel motion-card animate-fade-up overflow-hidden p-5">
      <div className="air-stream" aria-hidden="true" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin size={16} />
            {bundle.city.country}
          </div>
          <h2 className="text-2xl font-black tracking-normal">{bundle.city.name}</h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Source: {bundle.source}</p>
        </div>
        <button
          className={`focus-ring grid h-10 w-10 place-items-center rounded-lg border transition duration-300 ${
            isFavorite
              ? 'border-red-200 bg-red-50 text-red-600 dark:border-red-900 dark:bg-red-950'
              : 'border-slate-200 bg-white text-slate-500 hover:border-red-200 hover:text-red-500 dark:border-slate-700 dark:bg-slate-900'
          }`}
          type="button"
          onClick={() => dispatch(toggleFavorite({ name: bundle.city.name, country: bundle.city.country }))}
          title="Save favorite city"
          aria-label="Save favorite city"
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="mt-6 grid grid-cols-[auto,1fr] items-center gap-4">
        <div className="aqi-ring grid h-28 w-28 place-items-center rounded-full" style={{ '--aqi-angle': `${ringAngle}deg` }}>
          <div className={`grid h-20 w-20 place-items-center rounded-full ${band.className} text-white shadow-soft`}>
            <span className="text-3xl font-black">{bundle.aqiValue}</span>
          </div>
        </div>
        <div>
          <p className={`text-lg font-black ${band.textClass}`}>{band.label}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">AQI category from pollutant load</p>
          <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
            Health Risk Score: {bundle.healthRiskScore}/100
          </p>
        </div>
      </div>

      {!compact && (
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="metric-tile rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
            <Thermometer className="mb-2 text-sea dark:text-emerald-300" size={18} />
            <p className="text-xs uppercase text-slate-500">Temperature</p>
            <p className="text-lg font-black">{bundle.weather.temperature} C</p>
          </div>
          <div className="metric-tile rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
            <Droplets className="mb-2 text-sea dark:text-emerald-300" size={18} />
            <p className="text-xs uppercase text-slate-500">Humidity</p>
            <p className="text-lg font-black">{bundle.weather.humidity}%</p>
          </div>
        </div>
      )}
    </article>
  );
}
