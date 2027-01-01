import { appointments } from '../data/clinicData';

const OverviewView = ({ patients = [], onOpenPatient, onNavigate }) => {
  const totalObservations = patients.reduce(
    (sum, p) => sum + (p.diagnostic_list || []).filter((d) => d.status === 'Under Observation').length,
    0
  );

  const avgSystolic = (() => {
    const readings = patients
      .map((p) => p.diagnosis_history?.[p.diagnosis_history.length - 1]?.blood_pressure?.systolic?.value)
      .filter((v) => typeof v === 'number');
    if (readings.length === 0) return '—';
    return `${Math.round(readings.reduce((a, b) => a + b, 0) / readings.length)} mmHg`;
  })();

  const totalLabs = patients.reduce((sum, p) => sum + (p.lab_results || []).length, 0);

  const kpis = [
    { label: 'Total Patients', value: patients.length, bg: 'bg-[#D8FCF7]' },
    { label: 'Under Observation', value: totalObservations, bg: 'bg-[#FFF2CC]' },
    { label: 'Avg Latest Systolic', value: avgSystolic, bg: 'bg-[#F4F0FE]' },
    { label: 'Lab Reports', value: totalLabs, bg: 'bg-[#E0F3FA]' },
  ];

  const upcoming = appointments.filter((a) => a.status !== 'Completed').slice(0, 4);

  return (
    <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <div key={kpi.label} className={`${kpi.bg} rounded-2xl p-6 shadow-sm text-left`}>
            <span className="text-sm font-medium text-[#07263E]/80">{kpi.label}</span>
            <p className="text-3xl font-extrabold text-[#07263E] mt-2">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-8 items-start">
        <section className="bg-white rounded-2xl p-6 shadow-sm text-left">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-extrabold text-[#07263E]">Patient Snapshot</h2>
            <button
              type="button"
              onClick={() => onNavigate('Patients')}
              className="text-xs font-bold text-[#07263E] px-4 py-1.5 rounded-full bg-[#D8FCF7] hover:bg-[#01F0D0] transition-colors cursor-pointer"
            >
              View Directory
            </button>
          </div>

          <div className="flex flex-col divide-y divide-[#F6F7F8]">
            {patients.map((patient) => {
              const latest = patient.diagnosis_history?.[patient.diagnosis_history.length - 1];
              const bp = latest
                ? `${latest.blood_pressure.systolic.value}/${latest.blood_pressure.diastolic.value}`
                : 'N/A';

              return (
                <button
                  key={patient.id}
                  type="button"
                  onClick={() => onOpenPatient(patient.name)}
                  className="w-full flex items-center justify-between gap-4 py-3.5 px-2 hover:bg-[#F6F7F8] rounded-xl transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {patient.profile_picture ? (
                      <img
                        src={patient.profile_picture}
                        alt={patient.name}
                        className="w-10 h-10 rounded-full object-cover shrink-0"
                      />
                    ) : (
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-xs font-bold text-[#07263E]"
                        style={{ backgroundColor: patient.color }}
                      >
                        {patient.initials}
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#07263E] truncate">{patient.name}</p>
                      <p className="text-xs text-[#707070]">
                        {patient.gender}, {patient.age} &middot; {patient.insurance_type}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-bold text-[#07263E]">{bp}</p>
                    <p className="text-[11px] text-[#707070]">Latest BP</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <section className="bg-white rounded-2xl p-6 shadow-sm text-left">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-extrabold text-[#07263E]">Upcoming Appointments</h2>
            <button
              type="button"
              onClick={() => onNavigate('Schedule')}
              className="text-xs font-bold text-[#07263E] px-4 py-1.5 rounded-full bg-[#F6F7F8] hover:bg-[#D8FCF7] transition-colors cursor-pointer"
            >
              See Schedule
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {upcoming.map((apt) => (
              <div key={apt.id} className="p-4 rounded-xl bg-[#F6F7F8] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#07263E] truncate">{apt.patientName}</p>
                  <p className="text-xs text-[#707070] truncate">{apt.type}</p>
                  <p className="text-xs font-medium text-[#07263E] mt-1">
                    {apt.date} &middot; {apt.time}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold shrink-0 ${
                    apt.status === 'Confirmed' ? 'bg-[#E2F0D9] text-[#07263E]' : 'bg-[#FFF2CC] text-[#07263E]'
                  }`}
                >
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default OverviewView;
