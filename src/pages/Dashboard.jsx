import { useCallback, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RefreshCw } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import AQICard from '../components/AQICard';
import ChartSection from '../components/ChartSection';
import HealthAdvisoryPanel from '../components/HealthAdvisoryPanel';
import Loader from '../components/Loader';
import ErrorComponent from '../components/ErrorComponent';
import { fetchCityAirQuality } from '../store/slices/aqiSlice';
import { cityCatalog } from '../services/demoData';
import { pollutantLabels } from '../utils/aqi';

export default function Dashboard() {
  const { city = 'Delhi' } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { current, status, error, lastUpdated } = useSelector((state) => state.aqi);

  const loadCity = useCallback(
    (cityName) => {
      dispatch(fetchCityAirQuality(cityName));
    },
    [dispatch],
  );

  useEffect(() => {
    loadCity(decodeURIComponent(city));
  }, [city, loadCity]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      loadCity(decodeURIComponent(city));
    }, 300000);
    return () => window.clearInterval(timer);
  }, [city, loadCity]);

  const handleSearch = useCallback(
    (cityName) => {
      navigate(`/dashboard/${encodeURIComponent(cityName)}`);
    },
    [navigate],
  );

  return (
    <div className="space-y-6">
      <section className="dashboard-hero flex flex-col gap-4 overflow-hidden rounded-lg border border-white/70 bg-white/60 p-5 shadow-soft backdrop-blur dark:border-slate-800 dark:bg-slate-900/55 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-bold uppercase text-sea dark:text-emerald-300">
            <span className="live-dot" />
            Dashboard
          </p>
          <h1 className="mt-1 text-3xl font-black tracking-normal sm:text-4xl">City Air Quality Intelligence</h1>
        </div>
        <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
          <div className="min-w-0 sm:w-80">
            <SearchBar value={decodeURIComponent(city)} suggestions={cityCatalog} onSearch={handleSearch} />
          </div>
          <button
            className="focus-ring action-button inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-sea px-4 text-sm font-bold text-white transition hover:bg-emerald-700"
            type="button"
            onClick={() => loadCity(decodeURIComponent(city))}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
      </section>

      {status === 'loading' && !current && <Loader label="Loading city air data" />}
      {status === 'failed' && <ErrorComponent message={error} onRetry={() => loadCity(decodeURIComponent(city))} />}

      {current && (
        <>
          <section className="grid gap-5 lg:grid-cols-[0.9fr,1.1fr]">
            <AQICard bundle={current} />
            <div className="panel motion-card p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black">Pollutants</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Last updated {lastUpdated ? new Date(lastUpdated).toLocaleTimeString() : 'just now'}
                  </p>
                </div>
                {current.aqiValue > 100 && (
                  <span className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-700 dark:bg-red-950 dark:text-red-200">
                    High AQI Alert
                  </span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {Object.entries(current.pollutants).map(([key, value]) => (
                  <div key={key} className="metric-tile rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
                    <p className="text-xs font-bold uppercase text-slate-500">{pollutantLabels[key]}</p>
                    <p className="mt-2 text-2xl font-black">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
          <HealthAdvisoryPanel bundle={current} />
          <ChartSection bundle={current} />
        </>
      )}
    </div>
  );
}
