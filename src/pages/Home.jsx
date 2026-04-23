import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BellRing, Navigation, ShieldCheck, Sparkles, Wind } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import CityList from '../components/CityList';
import Loader from '../components/Loader';
import ErrorComponent from '../components/ErrorComponent';
import { cityCatalog } from '../services/demoData';
import { getCityCatalogBundles } from '../services/airQualityApi';
import { getAqiBand } from '../utils/aqi';

export default function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('desc');

  const loadFeatured = useCallback(async () => {
    setStatus('loading');
    setError(null);
    try {
      const data = await getCityCatalogBundles(6);
      setFeatured(data);
      setStatus('succeeded');
    } catch (err) {
      setError(err.message);
      setStatus('failed');
    }
  }, []);

  useEffect(() => {
    loadFeatured();
  }, [loadFeatured]);

  const filteredCities = useMemo(() => {
    return featured
      .filter((bundle) => filter === 'All' || getAqiBand(bundle.aqiValue).label === filter)
      .sort((a, b) => (sort === 'desc' ? b.aqiValue - a.aqiValue : a.aqiValue - b.aqiValue));
  }, [featured, filter, sort]);

  const handleSearch = useCallback(
    (city) => {
      navigate(`/dashboard/${encodeURIComponent(city)}`);
    },
    [navigate],
  );

  return (
    <div className="space-y-8">
      <section className="grid min-h-[calc(100vh-10rem)] items-center gap-8 py-4 lg:grid-cols-[1.05fr,0.95fr]">
        <div className="animate-fade-up">
          <p className="hero-kicker mb-3 inline-flex items-center gap-2 rounded-lg bg-white/85 px-3 py-2 text-sm font-bold text-sea shadow-sm dark:bg-slate-900/85 dark:text-emerald-300">
            <Sparkles size={16} />
            Real-time air quality with health intelligence
          </p>
          <h1 className="hero-title max-w-4xl text-4xl font-black tracking-normal text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            AirAware
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
            Track city pollution, compare pollutant loads, and get personalized recommendations for children,
            elderly people, and daily outdoor planning.
          </p>
          <div className="mt-6 max-w-xl">
            <SearchBar suggestions={cityCatalog} onSearch={handleSearch} />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="focus-ring action-button rounded-lg bg-sea px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700" to="/dashboard/Delhi">
              Open Dashboard
            </Link>
            <button
              className="focus-ring rounded-lg border border-slate-200 bg-white/90 px-5 py-3 text-sm font-bold text-slate-800 transition duration-300 hover:-translate-y-0.5 hover:border-sea/30 hover:text-sea hover:shadow-soft dark:border-slate-700 dark:bg-slate-900/90 dark:text-slate-100"
              type="button"
              onClick={() => {
                if (!navigator.geolocation) return;
                navigator.geolocation.getCurrentPosition(() => navigate('/dashboard/Delhi'));
              }}
            >
              Detect Nearby Air
            </button>
          </div>
        </div>

        <div className="relative grid gap-4">
          <div className="air-radar panel overflow-hidden p-5">
            <Wind className="text-sea dark:text-emerald-300" size={28} />
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div className="air-radar-bar h-full rounded-full bg-sea dark:bg-emerald-300" />
            </div>
            <p className="mt-4 text-sm font-bold text-slate-700 dark:text-slate-200">Live atmospheric scan</p>
          </div>
          {[
            { icon: ShieldCheck, label: 'Health Risk Score', text: 'Custom score combines AQI, particles, gases, and humidity.' },
            { icon: Navigation, label: 'Safe Time Outside', text: 'Clear daily timing suggestions for outdoor trips.' },
            { icon: BellRing, label: 'High AQI Alerts', text: 'Dashboard flags poor air and refreshes automatically.' },
          ].map(({ icon: Icon, label, text }) => (
            <div key={label} className="panel motion-card p-5">
              <Icon className="mb-3 text-sea dark:text-emerald-300" size={24} />
              <h2 className="text-lg font-black">{label}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {status === 'loading' && <Loader label="Loading featured cities" />}
      {status === 'failed' && <ErrorComponent message={error} onRetry={loadFeatured} />}
      {status === 'succeeded' && (
        <CityList cities={filteredCities} filter={filter} onFilterChange={setFilter} sort={sort} onSortChange={setSort} />
      )}
    </div>
  );
}
