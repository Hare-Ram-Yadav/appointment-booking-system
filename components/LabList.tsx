import React, { useState } from 'react';
import { LabTest } from '../types';
import { TestTube, Clock, IndianRupee, Search, Home, Globe, FlaskConical } from 'lucide-react';

interface LabListProps {
  labs: LabTest[];
  onBook: (lab: LabTest) => void;
}

export const LabList: React.FC<LabListProps> = ({ labs, onBook }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLabs = labs.filter(lab => 
    lab.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    lab.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'HOME_COLLECTION': return <Home className="w-4 h-4 mr-1" />;
      case 'ONLINE': return <Globe className="w-4 h-4 mr-1" />;
      default: return <FlaskConical className="w-4 h-4 mr-1" />;
    }
  };

  return (
    <div className="space-y-6 p-4">
      {/* Header & Search */}
      <div className="bg-gradient-to-r from-teal-500 to-emerald-600 p-8 rounded-2xl text-white shadow-lg relative overflow-hidden">
        <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">Diagnostic Labs</h2>
            <p className="text-teal-100 mb-6">Book checkups, blood tests, and online diagnostics.</p>
            
            <div className="relative max-w-xl">
            <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            <input
                type="text"
                placeholder="Search for tests (e.g. Thyroid, Full Body)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl text-gray-900 focus:outline-none shadow-sm"
            />
            </div>
        </div>
        <TestTube className="absolute right-[-20px] bottom-[-40px] w-64 h-64 text-white/10 opacity-50 rotate-45" />
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLabs.length > 0 ? (
          filteredLabs.map((lab) => (
            <div key={lab.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-gray-100 overflow-hidden flex flex-col">
              <div className="p-6 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-xl ${lab.type === 'HOME_COLLECTION' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                    <FlaskConical className="w-6 h-6" />
                  </div>
                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-bold uppercase flex items-center">
                    {getTypeIcon(lab.type)} {lab.type.replace('_', ' ')}
                  </span>
                </div>
                
                <h3 className="font-bold text-lg text-gray-900 mb-2">{lab.name}</h3>
                <p className="text-sm text-gray-500 line-clamp-2 mb-4">{lab.description}</p>
                
                <div className="flex items-center text-sm text-gray-500 mb-2">
                    <Clock className="w-4 h-4 mr-2" />
                    Report in {lab.turnaroundTime}
                </div>
              </div>
              
              <div className="px-6 pb-6 mt-auto">
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <div className="font-bold text-lg text-gray-900 flex items-center">
                    <IndianRupee className="w-4 h-4" />
                    {lab.price}
                  </div>
                  <button 
                    onClick={() => onBook(lab)}
                    className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Book Test
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10 text-gray-500">
            No lab tests found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};