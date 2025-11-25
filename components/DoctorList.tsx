import React, { useState, useMemo } from 'react';
import { Doctor } from '../types';
import { Star, Clock, IndianRupee, Search, MessageCircle } from 'lucide-react';

interface DoctorListProps {
  doctors: Doctor[];
  onBook: (doctor: Doctor) => void;
  onChat: (doctor: Doctor) => void;
}

export const DoctorList: React.FC<DoctorListProps> = ({ doctors, onBook, onChat }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGender, setSelectedGender] = useState<string>('all');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('all');

  // Derive unique specialties for the dropdown
  const specialties = useMemo(() => {
    const specs = new Set(doctors.map(d => d.specialty));
    return ['all', ...Array.from(specs)];
  }, [doctors]);

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGender = selectedGender === 'all' || doctor.gender === selectedGender;
    const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialty === selectedSpecialty;

    return matchesSearch && matchesGender && matchesSpecialty;
  });

  return (
    <div className="space-y-6 p-4">
      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 space-y-4 md:space-y-0 md:flex md:items-center md:space-x-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by doctor name or disease/specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        
        <div className="flex space-x-2">
          <select
            value={selectedSpecialty}
            onChange={(e) => setSelectedSpecialty(e.target.value)}
            className="px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All Specialties</option>
            {specialties.filter(s => s !== 'all').map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <select
            value={selectedGender}
            onChange={(e) => setSelectedGender(e.target.value)}
            className="px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-primary/20"
          >
            <option value="all">All Genders</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow border border-gray-100 overflow-hidden flex flex-col">
              <div className="flex p-4 space-x-4">
                <img src={doctor.image} alt={doctor.name} className="w-24 h-24 rounded-xl object-cover" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-lg text-gray-900">Dr. {doctor.name}</h3>
                      <p className="text-sm text-primary font-medium">{doctor.specialty}</p>
                      <p className="text-xs text-gray-500">{doctor.gender}</p>
                    </div>
                    <div className="flex items-center bg-yellow-50 px-2 py-1 rounded text-yellow-700">
                      <Star className="w-3 h-3 fill-current mr-1" />
                      <span className="text-xs font-bold">{doctor.rating}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">{doctor.experience} years experience</p>
                  <div className="flex items-center mt-3 text-gray-700 font-semibold">
                    <IndianRupee className="w-4 h-4 mr-1" />
                    {doctor.consultationFee}
                  </div>
                </div>
              </div>
              
              <div className="px-4 pb-4 mt-auto">
                <div className="pt-3 border-t border-gray-100 flex justify-between items-center space-x-2">
                  <button 
                    onClick={() => onChat(doctor)}
                    className="flex-1 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Chat
                  </button>
                  <button 
                    onClick={() => onBook(doctor)}
                    className="flex-1 bg-primary hover:bg-sky-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center py-10 text-gray-500">
            No doctors found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};