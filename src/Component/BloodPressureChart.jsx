import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

const BloodPressureChart = ({
  history = [],
  totalCount = history.length,
  timeframe = '6',
  onTimeframeChange,
}) => {
  if (history.length === 0) {
    return (
      <div className="h-[260px] w-full flex items-center justify-center text-sm text-[#707070]">
        No blood pressure data available.
      </div>
    );
  }

  const labels = history.map((h) => `${h.month}, ${h.year}`);

  const data = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: history.map((h) => h.blood_pressure.systolic.value),
        borderColor: '#E66FD2',
        backgroundColor: '#E66FD2',
        borderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 1.5,
        tension: 0.4,
        fill: false,
      },
      {
        label: 'Diastolic',
        data: history.map((h) => h.blood_pressure.diastolic.value),
        borderColor: '#8C6FE6',
        backgroundColor: '#8C6FE6',
        borderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 7,
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 1.5,
        tension: 0.4,
        fill: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#07263E',
        titleColor: '#FFFFFF',
        bodyColor: '#FFFFFF',
        padding: 10,
        cornerRadius: 8,
        callbacks: {
          afterLabel: (context) => {
            const entry = history[context.dataIndex];
            if (!entry) return '';
            const level =
              context.dataset.label === 'Systolic'
                ? entry.blood_pressure?.systolic?.levels
                : entry.blood_pressure?.diastolic?.levels;
            return level ? `Level: ${level}` : '';
          },
        },
      },
    },
    scales: {
      y: {
        min: 60,
        max: 180,
        ticks: { stepSize: 20, color: '#07263E' },
        grid: { color: '#CBC8D4' },
      },
      x: {
        grid: { display: false },
        ticks: {
          color: '#07263E',
          autoSkip: false,
          maxRotation: 0,
          minRotation: 0,
        },
      },
    },
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h3 className="text-lg font-bold text-[#07263E]">Blood Pressure</h3>
        {onTimeframeChange && (
          <select
            value={timeframe}
            onChange={(e) => onTimeframeChange(e.target.value)}
            aria-label="Select blood pressure timeframe"
            className="text-xs font-semibold text-[#07263E] bg-white/80 hover:bg-white border border-[#CBC8D4] rounded-full px-3 py-1.5 focus:outline-none focus:border-[#8C6FE6] cursor-pointer transition-colors"
          >
            <option value="3">Last 3 months</option>
            <option value="6">Last 6 months</option>
            <option value="all">All ({totalCount} months)</option>
          </select>
        )}
      </div>
      <div className="h-[230px] w-full">
        <Line data={data} options={options} />
      </div>
    </div>
  );
};

export default BloodPressureChart;
