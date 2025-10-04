
import React from 'react';
import { EMERGENCY_CONTACTS } from '../constants';

const Resources: React.FC = () => {
  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Emergency Contacts</h2>
        <p className="text-gray-600 mb-6">If you see an animal in immediate danger, please contact one of these local organizations.</p>
        <ul className="space-y-4">
          {EMERGENCY_CONTACTS.map((contact, index) => (
            <li key={index} className="flex items-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-2xl mr-4">{contact.icon}</div>
              <div className="flex-grow">
                <p className="font-semibold text-gray-800">{contact.name}</p>
                <a href={`tel:${contact.phone}`} className="text-blue-600 hover:underline">
                  {contact.phone}
                </a>
              </div>
              <a href={`tel:${contact.phone}`} className="ml-4 px-3 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors">
                <i className="fas fa-phone"></i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Resources;
