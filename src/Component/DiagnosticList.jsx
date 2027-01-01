import { useState } from 'react';

const STATUS_FILTERS = ['All', 'Under Observation', 'Stable', 'Cured'];

const getStatusBadgeClasses = (status) => {
  if (status === 'Under Observation') return 'bg-[#FFF2CC] text-[#07263E]';
  if (status === 'Stable') return 'bg-[#E2F0D9] text-[#07263E]';
  if (status === 'Cured') return 'bg-[#D8FCF7] text-[#07263E]';
  return 'bg-[#F8CECC] text-[#07263E]';
};

const DiagnosticList = ({ diagnostics = [] }) => {
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredDiagnostics =
    selectedStatus === 'All'
      ? diagnostics
      : diagnostics.filter((item) => item.status === selectedStatus);

  const countForStatus = (status) => {
    if (status === 'All') return diagnostics.length;
    return diagnostics.filter((item) => item.status === status).length;
  };

  return (
    <section className="bg-white rounded-2xl p-6 shadow-sm flex flex-col text-left max-h-[380px]">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <h3 className="text-xl font-extrabold text-[#07263E]">Diagnostic List</h3>

        {diagnostics.length > 0 && (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter diagnostics by status">
            {STATUS_FILTERS.map((status) => {
              const isActive = selectedStatus === status;
              const count = countForStatus(status);

              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setSelectedStatus(status)}
                  aria-pressed={isActive}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#07263E] text-white'
                      : 'bg-[#F6F7F8] text-[#07263E] hover:bg-[#D8FCF7]'
                  }`}
                >
                  {status} <span className={isActive ? 'opacity-80' : 'text-[#707070]'}>({count})</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {diagnostics.length === 0 ? (
        <p className="text-sm text-[#707070]">No diagnostics recorded.</p>
      ) : filteredDiagnostics.length === 0 ? (
        <div className="py-6 text-center">
          <p className="text-sm text-[#707070]">No diagnostics with status &ldquo;{selectedStatus}&rdquo;.</p>
          <button
            type="button"
            onClick={() => setSelectedStatus('All')}
            className="mt-3 px-4 py-1.5 rounded-full bg-[#D8FCF7] hover:bg-[#01F0D0] text-xs font-bold text-[#07263E] transition-colors cursor-pointer"
          >
            Show all
          </button>
        </div>
      ) : (
        <div className="overflow-auto pr-1 custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[480px]">
            <thead className="sticky top-0 bg-[#F6F7F8]">
              <tr className="text-sm font-bold text-[#07263E]">
                <th className="px-4 py-3 rounded-l-full">Problem / Diagnosis</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3 rounded-r-full">Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredDiagnostics.map((item) => (
                <tr
                  key={item.name}
                  className="text-sm border-b border-[#F6F7F8] last:border-0 hover:bg-[#F6F7F8]/50 transition-colors"
                >
                  <td className="px-4 py-4 font-semibold text-[#07263E]">{item.name}</td>
                  <td className="px-4 py-4 text-[#707070]">{item.description}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${getStatusBadgeClasses(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default DiagnosticList;
