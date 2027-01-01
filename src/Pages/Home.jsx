import { useState } from 'react';
import Navbar from '../Component/Navbar';
import PatientList from '../Component/PatientList';
import DiagnosisHistory from '../Component/DiagnosisHistory';
import ProfileSidebar from '../Component/ProfileSidebar';
import DiagnosticList from '../Component/DiagnosticList';
import OverviewView from '../Component/OverviewView';
import ScheduleView from '../Component/ScheduleView';
import MessagesView from '../Component/MessagesView';
import TransactionsView from '../Component/TransactionsView';
import { patients } from '../data/patients';

function Home() {
  const [activeTab, setActiveTab] = useState('Patients');
  const [activePatientName, setActivePatientName] = useState('Jessica Taylor');
  const [tempUnit, setTempUnit] = useState('F');

  const activePatient =
    patients.find((patient) => patient.name === activePatientName) || patients[0];

  const handleOpenPatient = (name) => {
    setActivePatientName(name);
    setActiveTab('Patients');
  };

  if (!activePatient) {
    return (
      <div className="flex items-center justify-center min-h-screen text-[#07263E] font-semibold">
        No patient data found.
      </div>
    );
  }

  return (
    <div className="bg-[#F6F7F8] min-h-screen p-4 md:p-8 flex flex-col gap-8 font-sans">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        tempUnit={tempUnit}
        onTempUnitChange={setTempUnit}
      />

      {activeTab === 'Overview' && (
        <OverviewView
          patients={patients}
          onOpenPatient={handleOpenPatient}
          onNavigate={setActiveTab}
        />
      )}

      {activeTab === 'Patients' && (
        <main className="grid grid-cols-1 lg:grid-cols-[360px_1fr_360px] gap-8 max-w-[1600px] mx-auto w-full items-start">
          <PatientList
            patients={patients}
            activePatientName={activePatient.name}
            onPatientSelect={setActivePatientName}
          />

          <div className="flex flex-col gap-8 w-full min-w-0">
            <DiagnosisHistory
              history={activePatient.diagnosis_history || []}
              tempUnit={tempUnit}
            />
            <DiagnosticList diagnostics={activePatient.diagnostic_list || []} />
          </div>

          <ProfileSidebar patient={activePatient} />
        </main>
      )}

      {activeTab === 'Schedule' && (
        <ScheduleView onOpenPatient={handleOpenPatient} />
      )}

      {activeTab === 'Message' && <MessagesView />}

      {activeTab === 'Transactions' && <TransactionsView />}
    </div>
  );
}

export default Home;
