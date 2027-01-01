import { useState } from 'react';
import BloodPressureChart from './BloodPressureChart';

const LevelIndicator = ({ level }) => {
  if (!level) return null;
  const lower = level.toLowerCase();
  const isHigher = lower.includes('higher');
  const isLower = lower.includes('lower');

  return (
    <p className="text-xs text-[#07263E] flex items-center gap-1.5 mt-1">
      {isHigher && (
        <span aria-hidden="true" className="text-[#07263E] text-[10px]">▲</span>
      )}
      {isLower && (
        <span aria-hidden="true" className="text-[#07263E] text-[10px]">▼</span>
      )}
      <span>{level}</span>
    </p>
  );
};

const getAverage = (items, getter) => {
  if (items.length === 0) return null;
  const sum = items.reduce((acc, item) => acc + (getter(item) ?? 0), 0);
  return Math.round(sum / items.length);
};

const DiagnosisHistory = ({ history = [], tempUnit = 'F' }) => {
  const [timeframe, setTimeframe] = useState('6');

  if (history.length === 0) {
    return (
      <section className="bg-white p-6 rounded-2xl shadow-sm">
        <h2 className="text-xl font-extrabold text-[#07263E] mb-4">Diagnosis History</h2>
        <p className="text-sm text-[#707070]">No diagnosis history available for this patient.</p>
      </section>
    );
  }

  const visibleHistory =
    timeframe === 'all' ? history : history.slice(-Number(timeframe));

  const latest = visibleHistory[visibleHistory.length - 1];
  const avgSystolic = getAverage(visibleHistory, (h) => h.blood_pressure?.systolic?.value);
  const avgDiastolic = getAverage(visibleHistory, (h) => h.blood_pressure?.diastolic?.value);
  const periodLabel = timeframe === 'all' ? `${history.length}m avg` : `${visibleHistory.length}m avg`;

  const formatTemperature = (val) => {
    if (typeof val !== 'number') return '—';
    if (tempUnit === 'C') {
      return `${(((val - 32) * 5) / 9).toFixed(1)}°C`;
    }
    return `${val}°F`;
  };

  const vitals = [
    {
      label: 'Respiratory Rate',
      value: `${latest.respiratory_rate?.value ?? '—'} bpm`,
      levels: latest.respiratory_rate?.levels,
      bg: 'bg-[#E0F3FA]',
      icon: (
        <svg viewBox="0 0 48 48" className="w-10 h-10 text-[#0b84b8]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M24 10v10" />
          <path d="M24 20c-4 0-12 2-12 12 0 4 2 6 5 6s5-3 5-7V20" />
          <path d="M24 20c4 0 12 2 12 12 0 4-2 6-5 6s-5-3-5-7V20" />
        </svg>
      ),
    },
    {
      label: 'Temperature',
      value: formatTemperature(latest.temperature?.value),
      levels: latest.temperature?.levels,
      bg: 'bg-[#FFE6E9]',
      icon: (
        <svg viewBox="0 0 48 48" className="w-10 h-10 text-[#d9485f]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M28 28.5V12a4 4 0 0 0-8 0v16.5a8 8 0 1 0 8 0Z" />
          <circle cx="24" cy="35" r="3" fill="currentColor" />
          <path d="M24 22v10" />
        </svg>
      ),
    },
    {
      label: 'Heart Rate',
      value: `${latest.heart_rate?.value ?? '—'} bpm`,
      levels: latest.heart_rate?.levels,
      bg: 'bg-[#FFE6F1]',
      icon: (
        <svg viewBox="0 0 48 48" className="w-10 h-10 text-[#d63384]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M24 39s-14-8.4-14-18.5A7.5 7.5 0 0 1 24 16a7.5 7.5 0 0 1 14 4.5C38 30.6 24 39 24 39Z" />
          <path d="M16 25h4l2-4 3 8 2-4h5" />
        </svg>
      ),
    },
  ];

  return (
    <section className="bg-white p-6 rounded-2xl shadow-sm">
      <h2 className="text-xl font-extrabold text-[#07263E] mb-6">Diagnosis History</h2>

      <div className="bg-[#F4F0FE] p-5 rounded-xl mb-6 grid grid-cols-1 xl:grid-cols-[1fr_200px] gap-6 items-start">
        <BloodPressureChart
          history={visibleHistory}
          totalCount={history.length}
          timeframe={timeframe}
          onTimeframeChange={setTimeframe}
        />

        <div className="flex flex-row xl:flex-col gap-6 xl:gap-4 xl:pt-2">
          <div className="flex-1 xl:border-b xl:border-[#CBC8D4] xl:pb-4">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#E66FD2]" aria-hidden="true" />
              <span className="text-sm font-bold text-[#07263E]">Systolic</span>
            </div>
            <h3 className="text-2xl font-bold text-[#07263E] mt-1">
              {latest.blood_pressure?.systolic?.value ?? '—'}
            </h3>
            <p className="text-[11px] font-medium text-[#707070]">
              {avgSystolic ?? '—'} ({periodLabel})
            </p>
            <LevelIndicator level={latest.blood_pressure?.systolic?.levels} />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#8C6FE6]" aria-hidden="true" />
              <span className="text-sm font-bold text-[#07263E]">Diastolic</span>
            </div>
            <h3 className="text-2xl font-bold text-[#07263E] mt-1">
              {latest.blood_pressure?.diastolic?.value ?? '—'}
            </h3>
            <p className="text-[11px] font-medium text-[#707070]">
              {avgDiastolic ?? '—'} ({periodLabel})
            </p>
            <LevelIndicator level={latest.blood_pressure?.diastolic?.levels} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {vitals.map((vital) => (
          <div key={vital.label} className={`${vital.bg} rounded-xl p-4 flex flex-col text-left`}>
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-3 shadow-xs">
              {vital.icon}
            </div>
            <span className="text-sm font-medium text-[#07263E]">{vital.label}</span>
            <span className="text-2xl font-extrabold text-[#07263E] mt-0.5">{vital.value}</span>
            <LevelIndicator level={vital.levels} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default DiagnosisHistory;
