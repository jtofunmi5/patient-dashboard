import { useState, useRef, useEffect } from 'react';
import searchIcon from '../assets/search.svg';
import moreHorizIcon from '../assets/moreHoriz.svg';

const PatientList = ({ patients = [], activePatientName, onPatientSelect }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredPatients = normalizedQuery
    ? patients.filter((patient) => {
        const matchesName = patient.name.toLowerCase().includes(normalizedQuery);
        const matchesGender = patient.gender.toLowerCase().includes(normalizedQuery);
        const matchesDiagnosis = (patient.diagnostic_list || []).some((d) =>
          d.name.toLowerCase().includes(normalizedQuery)
        );
        return matchesName || matchesGender || matchesDiagnosis;
      })
    : patients;

  const handleToggleSearch = () => {
    if (searchOpen) {
      setQuery('');
      setSearchOpen(false);
    } else {
      setSearchOpen(true);
    }
  };

  return (
    <aside className="bg-white rounded-2xl p-5 shadow-sm max-h-[850px] flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-extrabold text-[#07263E]">Patients</h2>
        <button
          type="button"
          onClick={handleToggleSearch}
          aria-label={searchOpen ? 'Close patient search' : 'Search patients'}
          aria-expanded={searchOpen}
          className="p-1.5 rounded-full hover:bg-[#F6F7F8] transition-colors cursor-pointer"
        >
          {searchOpen ? (
            <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#07263E]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          ) : (
            <img src={searchIcon} alt="" className="w-5 h-5 opacity-80 hover:opacity-100 transition-opacity" />
          )}
        </button>
      </div>

      {searchOpen && (
        <div className="mb-4">
          <div className="relative flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setQuery('');
                  setSearchOpen(false);
                }
              }}
              placeholder="Search name, gender, or condition..."
              aria-label="Filter patients"
              className="w-full rounded-full border border-[#E3E4E6] bg-[#F6F7F8] px-4 py-2 pr-9 text-sm text-[#07263E] placeholder:text-[#707070] focus:border-[#01F0D0] focus:bg-white focus:outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 text-[#707070] hover:text-[#07263E] cursor-pointer"
              >
                <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                  <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
                </svg>
              </button>
            )}
          </div>
          {normalizedQuery && (
            <p className="text-xs text-[#707070] mt-2 px-1">
              Showing {filteredPatients.length} of {patients.length} patients
            </p>
          )}
        </div>
      )}

      <div className="flex flex-col gap-1 overflow-y-auto pr-1 custom-scrollbar flex-1">
        {filteredPatients.length > 0 ? (
          filteredPatients.map((patient) => {
            const isActive = patient.name === activePatientName;

            return (
              <button
                key={patient.id}
                type="button"
                onClick={() => onPatientSelect?.(patient.name)}
                aria-pressed={isActive}
                className={`w-full flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all text-left ${
                  isActive ? 'bg-[#D8FCF7]' : 'hover:bg-[#F6F7F8]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {patient.profile_picture ? (
                    <img
                      src={patient.profile_picture}
                      alt={patient.name}
                      className="w-12 h-12 rounded-full object-cover shrink-0"
                    />
                  ) : (
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 text-sm font-bold text-[#07263E]"
                      style={{ backgroundColor: patient.color }}
                    >
                      {patient.initials}
                    </div>
                  )}

                  <div className="flex flex-col text-left min-w-0">
                    <span className="text-sm font-bold text-[#07263E] block truncate max-w-[160px]">
                      {patient.name}
                    </span>
                    <span className="text-xs text-[#707070] font-medium">
                      {patient.gender}, {patient.age}
                    </span>
                  </div>
                </div>

                <img
                  src={moreHorizIcon}
                  alt=""
                  className={`w-6 h-6 shrink-0 transition-opacity ${isActive ? 'opacity-100' : 'opacity-40'}`}
                />
              </button>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
            <p className="text-sm font-semibold text-[#07263E]">No matching patients</p>
            <p className="text-xs text-[#707070] mt-1">No results found for &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-4 px-4 py-1.5 rounded-full bg-[#D8FCF7] hover:bg-[#01F0D0] text-xs font-bold text-[#07263E] transition-colors cursor-pointer"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </aside>
  );
};

export default PatientList;
