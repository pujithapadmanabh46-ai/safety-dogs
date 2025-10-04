
import React from 'react';
import { Report } from '../types';

interface ReportCardProps {
  report: Report;
  onClose?: () => void;
}

const ReportCard: React.FC<ReportCardProps> = ({ report, onClose }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden animate-fade-in">
      <div className="relative">
        <img src={`data:image/jpeg;base64,${report.image}`} alt="Reported dog" className="w-full h-56 object-cover" />
        {onClose && (
            <button onClick={onClose} className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full h-8 w-8 flex items-center justify-center hover:bg-opacity-75 focus:outline-none">
                <i className="fas fa-times"></i>
            </button>
        )}
      </div>
      <div className="p-4 sm:p-6">
        <div className="mb-4">
            <p className="text-sm text-gray-500"><i className="fas fa-clock mr-2"></i>{report.timestamp}</p>
            <p className="text-sm text-gray-500"><i className="fas fa-map-marker-alt mr-2"></i>Location: {report.location.lat.toFixed(4)}, {report.location.lng.toFixed(4)}</p>
        </div>

        <p className="text-gray-700 mb-4 italic">"{report.description}"</p>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
          <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
            <i className="fas fa-brain mr-2 text-blue-500"></i> AI Analysis
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex">
              <span className="font-semibold text-gray-600 w-20">Breed:</span>
              <span className="text-gray-800">{report.analysis.breed}</span>
            </div>
            <div className="flex">
              <span className="font-semibold text-gray-600 w-20">Condition:</span>
              <span className="text-gray-800">{report.analysis.condition}</span>
            </div>
            <div className="flex">
              <span className="font-semibold text-gray-600 w-20">Mood:</span>
              <span className="text-gray-800">{report.analysis.mood}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportCard;
