import { Activity, Baby, ShieldAlert, UserRound } from 'lucide-react';
import { getHealthAdvice, getSafeOutsideWindow } from '../utils/aqi';

export default function HealthAdvisoryPanel({ bundle }) {
  const advice = getHealthAdvice(bundle.aqiValue, bundle.healthRiskScore);
  const safeWindow = getSafeOutsideWindow(bundle.healthRiskScore);
  const groups = [
    { label: 'General public', text: advice.general, icon: UserRound },
    { label: 'Children', text: advice.children, icon: Baby },
    { label: 'Elderly', text: advice.elderly, icon: ShieldAlert },
  ];

  return (
    <section className="panel motion-card p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-black">Smart Health Advisory</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Personalized guidance from AQI, particles, gases, and humidity.</p>
        </div>
        <div className="action-button rounded-lg bg-sea px-4 py-3 text-white">
          <p className="text-xs font-semibold uppercase">Safe time outside</p>
          <p className="font-black">{safeWindow}</p>
        </div>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        {groups.map(({ label, text, icon: Icon }) => (
          <div key={label} className="metric-tile rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
            <Icon className="mb-3 text-sea dark:text-emerald-300" size={22} />
            <p className="font-black">{label}</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {advice.actions.map((action) => (
          <span key={action} className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-sea dark:bg-emerald-950 dark:text-emerald-200">
            <Activity size={15} />
            {action}
          </span>
        ))}
      </div>
    </section>
  );
}
