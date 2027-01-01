import { useState } from 'react';
import { transactions } from '../data/clinicData';

const STATUS_FILTERS = ['All', 'Paid', 'Pending', 'Overdue'];

const badgeClasses = {
  Paid: 'bg-[#E2F0D9] text-[#07263E]',
  Pending: 'bg-[#FFF2CC] text-[#07263E]',
  Overdue: 'bg-[#F8CECC] text-[#07263E]',
};

const TransactionsView = () => {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? transactions : transactions.filter((t) => t.status === filter);
  const sumByStatus = (status) =>
    transactions.filter((t) => t.status === status).reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="max-w-[1600px] mx-auto w-full flex flex-col gap-8">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
        <div className="bg-[#E2F0D9] rounded-2xl p-6 shadow-sm">
          <span className="text-sm font-medium text-[#07263E]/80">Collected (Paid)</span>
          <p className="text-3xl font-extrabold text-[#07263E] mt-2">${sumByStatus('Paid').toLocaleString()}</p>
        </div>
        <div className="bg-[#FFF2CC] rounded-2xl p-6 shadow-sm">
          <span className="text-sm font-medium text-[#07263E]/80">Pending Claims</span>
          <p className="text-3xl font-extrabold text-[#07263E] mt-2">${sumByStatus('Pending').toLocaleString()}</p>
        </div>
        <div className="bg-[#F8CECC] rounded-2xl p-6 shadow-sm">
          <span className="text-sm font-medium text-[#07263E]/80">Overdue</span>
          <p className="text-3xl font-extrabold text-[#07263E] mt-2">${sumByStatus('Overdue').toLocaleString()}</p>
        </div>
      </div>

      <section className="bg-white rounded-2xl p-6 shadow-sm text-left">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-xl font-extrabold text-[#07263E]">Billing &amp; Transactions</h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter transactions by status">
            {STATUS_FILTERS.map((status) => {
              const isActive = filter === status;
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
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        <div className="overflow-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead className="bg-[#F6F7F8]">
              <tr className="text-sm font-bold text-[#07263E]">
                <th className="px-4 py-3 rounded-l-full">Invoice</th>
                <th className="px-4 py-3">Patient</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Insurance</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Amount</th>
                <th className="px-4 py-3 rounded-r-full">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx) => (
                <tr key={tx.id} className="text-sm border-b border-[#F6F7F8] last:border-0 hover:bg-[#F6F7F8]/50">
                  <td className="px-4 py-4 font-bold text-[#07263E]">{tx.id}</td>
                  <td className="px-4 py-4 font-semibold text-[#07263E]">{tx.patientName}</td>
                  <td className="px-4 py-4 text-[#707070]">{tx.service}</td>
                  <td className="px-4 py-4 text-[#707070]">{tx.insurance}</td>
                  <td className="px-4 py-4 text-[#707070]">{tx.date}</td>
                  <td className="px-4 py-4 font-bold text-[#07263E]">${tx.amount.toFixed(2)}</td>
                  <td className="px-4 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${badgeClasses[tx.status]}`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default TransactionsView;
