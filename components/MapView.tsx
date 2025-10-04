
import React, { useState } from 'react';
import { Report } from '../types';
import ReportCard from './ReportCard';

interface MapViewProps {
  reports: Report[];
}

// These are constants to map lat/lng to pixels on our static map image.
// This is a simplified simulation and would need to be adjusted for a real map image.
const MAP_WIDTH = 800;
const MAP_HEIGHT = 600;
const MAP_LAT_RANGE = { MIN: 34.0, MAX: 34.1 }; // Example: Los Angeles area
const MAP_LNG_RANGE = { MIN: -118.3, MAX: -118.2 };

const MapView: React.FC<MapViewProps> = ({ reports }) => {
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const getPosition = (lat: number, lng: number) => {
    const percentX = (lng - MAP_LNG_RANGE.MIN) / (MAP_LNG_RANGE.MAX - MAP_LNG_RANGE.MIN);
    const percentY = (MAP_LAT_RANGE.MAX - lat) / (MAP_LAT_RANGE.MAX - MAP_LAT_RANGE.MIN);

    return {
      left: `${Math.max(0, Math.min(100, percentX * 100))}%`,
      top: `${Math.max(0, Math.min(100, percentY * 100))}%`,
    };
  };

  if (reports.length === 0) {
    return (
      <div className="text-center p-8 bg-white rounded-lg shadow-md">
        <i className="fas fa-map-marked-alt text-5xl text-gray-400 mb-4"></i>
        <h3 className="text-xl font-semibold text-gray-700">No Reports Yet</h3>
        <p className="text-gray-500 mt-2">Submit a report to see it appear on the map.</p>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="relative w-full max-w-4xl mx-auto bg-gray-200 rounded-lg shadow-xl overflow-hidden aspect-[4/3]">
        <img src="https://picsum.photos/seed/map/800/600" alt="Area Map" className="w-full h-full object-cover" />

        {reports.map((report) => (
          <button
            key={report.id}
            onClick={() => setSelectedReport(report)}
            className="absolute -translate-x-1/2 -translate-y-1/2 transform transition-transform hover:scale-125 focus:outline-none"
            style={getPosition(report.location.lat, report.location.lng)}
            title={`Reported at ${report.timestamp}`}
          >
            <i className={`fas fa-map-pin text-4xl ${selectedReport?.id === report.id ? 'text-blue-500' : 'text-red-500 opacity-80'}`}></i>
          </button>
        ))}
      </div>
      {selectedReport && (
        <div className="mt-6 max-w-4xl mx-auto">
           <ReportCard report={selectedReport} onClose={() => setSelectedReport(null)} />
        </div>
      )}
    </div>
  );
};

export default MapView;
