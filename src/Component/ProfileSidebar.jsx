import { useState, useEffect } from 'react';
import birthIcon from '../assets/BirthIcon.svg';
import femaleIcon from '../assets/FemaleIcon.svg';
import phoneIcon from '../assets/PhoneIcon.svg';
import insuranceIcon from '../assets/InsuranceIcon.svg';
import LabResults from './LabResults';

const formatDate = (isoDate) => {
  if (!isoDate) return 'N/A';
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const getStatusBadgeClasses = (status) => {
  if (status === 'Under Observation') return 'bg-[#FFF2CC] text-[#07263E]';
  if (status === 'Stable') return 'bg-[#E2F0D9] text-[#07263E]';
  if (status === 'Cured') return 'bg-[#D8FCF7] text-[#07263E]';
  return 'bg-[#F8CECC] text-[#07263E]';
};

const ProfileSidebar = ({ patient }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  if (!patient) {
    return (
      <aside className="bg-white rounded-2xl p-6 shadow-sm text-center text-[#07263E] font-bold">
        Select a patient to view details.
      </aside>
    );
  }

  const infoItems = [
    { label: 'Date Of Birth', value: formatDate(patient.date_of_birth), icon: birthIcon },
    { label: 'Gender', value: patient.gender, icon: femaleIcon },
    { label: 'Phone Number', value: patient.phone_number, icon: phoneIcon },
    { label: 'Emergency Contact', value: patient.emergency_contact, icon: phoneIcon },
    { label: 'Insurance Provider', value: patient.insurance_type, icon: insuranceIcon },
  ];

  const latestVitals =
    patient.diagnosis_history && patient.diagnosis_history.length > 0
      ? patient.diagnosis_history[patient.diagnosis_history.length - 1]
      : null;

  return (
    <aside className="flex flex-col gap-8 w-full">
      <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center text-center">
        {patient.profile_picture ? (
          <img
            src={patient.profile_picture}
            alt={patient.name}
            className="w-28 h-28 rounded-full object-cover mb-4 border-2 border-[#01F0D0]"
          />
        ) : (
          <div
            className="w-28 h-28 rounded-full flex items-center justify-center mb-4 border-2 border-[#01F0D0] text-3xl font-extrabold text-[#07263E]"
            style={{ backgroundColor: patient.color || '#D9E1F2' }}
            aria-label={patient.name}
          >
            {patient.initials}
          </div>
        )}

        <h2 className="text-2xl font-extrabold text-[#07263E] mb-6">{patient.name}</h2>

        <div className="w-full flex flex-col gap-6 text-left">
          {infoItems.map((item) => (
            <div key={item.label} className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center shrink-0">
                <img src={item.icon} alt="" className="w-5 h-5" />
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs text-[#707070] font-medium">{item.label}</span>
                <span className="text-sm font-bold text-[#07263E] truncate">{item.value || 'N/A'}</span>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="mt-8 w-full bg-[#01F0D0] hover:bg-[#01d4b8] text-[#07263E] font-bold py-3 px-4 rounded-full transition-all tracking-wide text-sm shadow-sm cursor-pointer"
        >
          Show All Information
        </button>
      </div>

      <LabResults results={patient.lab_results || []} patientName={patient.name} />

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#07263E]/50 backdrop-blur-xs p-4"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="patient-modal-title"
            className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto custom-scrollbar p-6 md:p-8 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#F6F7F8] pb-5 mb-6">
              <div className="flex items-center gap-4">
                {patient.profile_picture ? (
                  <img
                    src={patient.profile_picture}
                    alt={patient.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#01F0D0] shrink-0"
                  />
                ) : (
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center border-2 border-[#01F0D0] text-xl font-extrabold text-[#07263E] shrink-0"
                    style={{ backgroundColor: patient.color || '#D9E1F2' }}
                  >
                    {patient.initials}
                  </div>
                )}
                <div>
                  <h2 id="patient-modal-title" className="text-2xl font-extrabold text-[#07263E]">
                    {patient.name}
                  </h2>
                  <p className="text-sm text-[#707070] font-medium">
                    {patient.gender} &middot; {patient.age} years old &middot; ID: {patient.id}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Close patient information"
                className="p-2 rounded-full hover:bg-[#F6F7F8] text-[#07263E] transition-colors cursor-pointer"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              {infoItems.map((item) => (
                <div key={item.label} className="flex items-center gap-3 bg-[#F6F7F8] rounded-xl p-3.5">
                  <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0">
                    <img src={item.icon} alt="" className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs text-[#707070] font-medium">{item.label}</span>
                    <span className="text-sm font-bold text-[#07263E] truncate">{item.value || 'N/A'}</span>
                  </div>
                </div>
              ))}
            </div>

            {latestVitals && (
              <div className="mb-6">
                <h3 className="text-base font-extrabold text-[#07263E] mb-3">
                  Latest Vitals ({latestVitals.month} {latestVitals.year})
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="bg-[#F4F0FE] rounded-xl p-3">
                    <span className="text-xs text-[#707070] block">Blood Pressure</span>
                    <span className="text-base font-extrabold text-[#07263E]">
                      {latestVitals.blood_pressure.systolic.value}/{latestVitals.blood_pressure.diastolic.value}
                    </span>
                  </div>
                  <div className="bg-[#E0F3FA] rounded-xl p-3">
                    <span className="text-xs text-[#707070] block">Resp. Rate</span>
                    <span className="text-base font-extrabold text-[#07263E]">
                      {latestVitals.respiratory_rate.value} bpm
                    </span>
                  </div>
                  <div className="bg-[#FFE6E9] rounded-xl p-3">
                    <span className="text-xs text-[#707070] block">Temperature</span>
                    <span className="text-base font-extrabold text-[#07263E]">
                      {latestVitals.temperature.value}°F
                    </span>
                  </div>
                  <div className="bg-[#FFE6F1] rounded-xl p-3">
                    <span className="text-xs text-[#707070] block">Heart Rate</span>
                    <span className="text-base font-extrabold text-[#07263E]">
                      {latestVitals.heart_rate.value} bpm
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-base font-extrabold text-[#07263E] mb-3">
                Active Diagnostics ({(patient.diagnostic_list || []).length})
              </h3>
              {(patient.diagnostic_list || []).length > 0 ? (
                <div className="flex flex-col gap-2">
                  {patient.diagnostic_list.map((diag) => (
                    <div
                      key={diag.name}
                      className="flex items-start justify-between gap-4 border border-[#F6F7F8] rounded-xl p-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#07263E]">{diag.name}</p>
                        <p className="text-xs text-[#707070] mt-0.5">{diag.description}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusBadgeClasses(diag.status)}`}
                      >
                        {diag.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-[#707070]">No diagnostics recorded.</p>
              )}
            </div>

            <div className="mb-6">
              <h3 className="text-base font-extrabold text-[#07263E] mb-3">
                Lab Results ({(patient.lab_results || []).length})
              </h3>
              <div className="flex flex-wrap gap-2">
                {(patient.lab_results || []).map((result) => (
                  <span
                    key={result}
                    className="px-3 py-1.5 rounded-full bg-[#F6F7F8] text-xs font-semibold text-[#07263E]"
                  >
                    {result}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-[#F6F7F8]">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2.5 rounded-full bg-[#07263E] hover:bg-[#0d3a5c] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default ProfileSidebar;
