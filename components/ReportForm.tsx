
import React, { useState, useRef } from 'react';
import { Report } from '../types';
import { analyzeDogImage } from '../services/geminiService';
import Spinner from './Spinner';

interface ReportFormProps {
  onReportSubmit: (report: Report) => void;
}

const ReportForm: React.FC<ReportFormProps> = ({ onReportSubmit }) => {
  const [description, setDescription] = useState('');
  const [image, setImage] = useState<{ file: File; base64: string } | null>(null);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [locationLoading, setLocationLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage({ file, base64: (reader.result as string).split(',')[1] });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGetLocation = () => {
    setLocationLoading(true);
    setError('');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
        setLocationLoading(false);
      },
      () => {
        setError('Could not get location. Please enable location services.');
        setLocationLoading(false);
      }
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!image || !location || !description) {
      setError('Please fill all fields, upload an image, and provide location.');
      return;
    }
    setError('');
    setLoading(true);

    const analysis = await analyzeDogImage(image.base64, image.file.type, description);

    const newReport: Report = {
      id: new Date().toISOString(),
      location,
      image: image.base64,
      description,
      analysis,
      timestamp: new Date().toLocaleString(),
    };

    onReportSubmit(newReport);
    setLoading(false);
  };

  return (
    <div className="max-w-lg mx-auto bg-white p-6 md:p-8 rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Report a Dog in Need</h2>
      <p className="text-gray-600 mb-6">Your report can help save a life. Please provide as much detail as possible.</p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Photo of the Dog</label>
          <div
            className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-blue-500 transition"
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="space-y-1 text-center">
              {image ? (
                <img src={`data:${image.file.type};base64,${image.base64}`} alt="Preview" className="mx-auto h-24 w-24 object-cover rounded-md" />
              ) : (
                <i className="fas fa-camera text-4xl text-gray-400"></i>
              )}
              <div className="flex text-sm text-gray-600">
                <p className="pl-1">{image ? 'Change photo' : 'Upload a photo'}</p>
              </div>
               <p className="text-xs text-gray-500">{image ? image.file.name : 'PNG, JPG up to 10MB'}</p>
            </div>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
           <button type="button" onClick={handleGetLocation} className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300">
             {locationLoading ? <Spinner/> : <><i className="fas fa-map-marker-alt mr-2"></i> Get Current Location</>}
           </button>
           {location && <p className="text-sm text-green-600 mt-2 text-center">Location captured: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}</p>}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            id="description"
            rows={4}
            className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Describe the dog's condition, behavior, and surroundings..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
        </div>
        
        {error && <p className="text-sm text-red-600">{error}</p>}
        
        <div>
           <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-300">
             {loading ? <Spinner/> : 'Submit Report'}
           </button>
        </div>
      </form>
    </div>
  );
};

export default ReportForm;
