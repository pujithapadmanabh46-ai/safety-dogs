
import React, { useState, useCallback } from 'react';
import { Report, View } from './types';
import Header from './components/Header';
import ReportForm from './components/ReportForm';
import MapView from './components/MapView';
import Resources from './components/Resources';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [currentView, setCurrentView] = useState<View>(View.REPORT);

  const addReport = useCallback((newReport: Report) => {
    setReports(prevReports => [...prevReports, newReport]);
    setCurrentView(View.MAP); // Switch to map view after successful report
  }, []);

  const renderView = () => {
    switch (currentView) {
      case View.MAP:
        return <MapView reports={reports} />;
      case View.RESOURCES:
        return <Resources />;
      case View.REPORT:
      default:
        return <ReportForm onReportSubmit={addReport} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-6 md:py-8">
        {renderView()}
      </main>
      <BottomNav currentView={currentView} setCurrentView={setCurrentView} />
    </div>
  );
};

export default App;
