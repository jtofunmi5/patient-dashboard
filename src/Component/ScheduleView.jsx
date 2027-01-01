import { useState } from 'react';
import { appointments as initialAppointments } from '../data/clinicData';

const FILTERS = ['All', 'Confirmed', 'Pending', 'Completed'];

const statusClasses = {
  Confirmed: 'bg-[#E2F0D9] text-[#07263E]',
  Pending: 'bg-[#FFF2CC] text-[#07263E]',
  Completed: 'bg-[#D8FCF7] text-[#07263E]',
};

const ScheduleView = ({ onOpenPatient }) => {
  const [items, setItems] = useState(initialAppointments);
  const [filter, setFilter] = useState('All');

  const visible = filter === 'All' ? items : items.filter((a) => a.status === filter);

  const cycleStatus = (id) => {
    setItems((prev) =>
      prev.map((apt) => {
        if (apt.id !== id) return apt;
        const nextStatus =
          apt.status === 'Pending'
            ? 'Confirmed'
            : apt.status === 'Confirmed'
            ? 'Completed'
            : 'Pending';
        return { ...apt, status: nextStatus };
      })
    );
  };

  return (
    <section className="max-w-[1600px] mx-auto w-full bg-white rounded-2xl p-6 shadow-sm text-left">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-extrabold text-[#07263E]">Appointment Schedule</h2>
          <p className="text-sm text-[#707070] mt-1">Click a status badge to cycle Pending → Confirmed → Completed.</p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter appointments by status">
          {FILTERS.map((status) => {
            const isActive = filter === status;
            const count = status === 'All' ? items.length : items.filter((i) => i.status === status).length;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setFilter(status)}
                aria-pressed={isActive}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  isActive ? 'bg-[#07263E] text-white' : 'bg-[#F6F7F8] text-[#07263E] hover:bg-[#D8FCF7]'
                }`}
              >
                {status} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <div className="overflow-auto custom-scrollbar">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead className="bg-[#F6F7F8]">
            <tr className="text-sm font-bold text-[#07263E]">
              <th className="px-4 py-3 rounded-l-full">Patient</th>
              <th className="px-4 py-3">Date &amp; Time</th>
              <th className="px-4 py-3">Visit Reason</th>
              <th className="px-4 py-3">Provider</th>
              <th className="px-4 py-3 rounded-r-full">Status</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((apt) => (
              <tr key={apt.id} className="text-sm border-b border-[#F6F7F8] last:border-0 hover:bg-[#F6F7F8]/50">
                <td className="px-4 py-4">
                  <button
                    type="button"
                    onClick={() => onOpenPatient(apt.patientName)}
                    className="font-bold text-[#07263E] hover:underline cursor-pointer"
                  >
                    {apt.patientName}
                  </button>
                </td>
                <td className="px-4 py-4 text-[#07263E]">
                  {apt.date} &middot; <span className="text-[#707070]">{apt.time}</span>
                </td>
                <td className="px-4 py-4 text-[#707070]">{apt.type}</td>
                <td className="px-4 py-4 text-[#707070]">{apt.doctor}</td>
                <td className="px-4 py-4">
                  <button
                    type="button"
                    onClick={() => cycleStatus(apt.id)}
                    title="Click to update status"
                    className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-opacity hover:opacity-80 ${
                      statusClasses[apt.status] || 'bg-[#F6F7F8] text-[#07263E]'
                    }`}
                  >
                    {apt.status}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ScheduleView;
