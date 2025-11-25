import React from 'react';
import { Doctor, Appointment, User } from '../types';
import { Calendar, Video, Clock, User as UserIcon, IndianRupee } from 'lucide-react';

interface DoctorDashboardProps {
  doctor: Doctor | undefined;
  appointments: Appointment[];
  patients: User[];
  onJoinCall: (appt: Appointment) => void;
}

export const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ doctor, appointments, onJoinCall }) => {
  if (!doctor) return <div>Doctor profile not found.</div>;

  const myAppointments = appointments.filter(a => a.doctorId === doctor.id);
  const totalRevenue = myAppointments.length * doctor.consultationFee;

  return (
    <div className="pb-20 space-y-8">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-6">
        <img src={doctor.image} alt={doctor.name} className="w-20 h-20 rounded-full object-cover" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dr. {doctor.name}</h1>
          <p className="text-gray-500">{doctor.specialty}</p>
          <div className="flex items-center space-x-4 mt-2">
            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">Doctor Dashboard</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Scheduled Sessions (Slots) */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold mb-4 flex items-center"><Clock className="w-5 h-5 mr-2 text-primary" /> My Scheduled Sessions</h2>
          <div className="flex flex-wrap gap-2">
            {doctor.availableSlots.map(slot => (
              <div key={slot} className="bg-gray-100 px-3 py-1 rounded-lg text-sm text-gray-700">{slot}</div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
           <h2 className="text-lg font-bold mb-4">Overview</h2>
           <div className="grid grid-cols-3 gap-4">
              <div className="bg-green-50 p-4 rounded-xl">
                 <p className="text-2xl font-bold text-green-700">{myAppointments.length}</p>
                 <p className="text-xs text-green-600">Total Appointments</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-xl">
                 <p className="text-2xl font-bold text-purple-700">{doctor.rating}</p>
                 <p className="text-xs text-purple-600">Patient Rating</p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-xl">
                 <p className="text-2xl font-bold text-yellow-700 flex items-center"><IndianRupee className="w-4 h-4" />{totalRevenue}</p>
                 <p className="text-xs text-yellow-600">Total Revenue</p>
              </div>
           </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Upcoming Appointments</h2>
        <div className="space-y-4">
          {myAppointments.length === 0 && <p className="text-gray-500">No upcoming appointments.</p>}
          {myAppointments.map(appt => (
            <div key={appt.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start space-x-4">
                <div className="bg-gray-100 p-3 rounded-full">
                  <UserIcon className="w-6 h-6 text-gray-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Patient: {appt.patientName}</h3>
                  <div className="flex items-center mt-1 text-sm font-medium text-gray-700">
                    <Calendar className="w-4 h-4 mr-2 text-primary" />
                    {new Date(appt.date).toLocaleDateString()} at {appt.time}
                  </div>
                  <span className={`inline-block mt-2 px-2 py-0.5 rounded text-xs font-bold uppercase ${appt.status === 'upcoming' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>{appt.status}</span>
                  {appt.transactionId && (
                     <p className="text-xs text-gray-400 mt-1 font-mono">TxID: {appt.transactionId}</p>
                  )}
                </div>
              </div>
              <button 
                onClick={() => onJoinCall(appt)}
                className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-sky-600 transition-colors shadow-lg shadow-primary/30 flex items-center justify-center space-x-2"
              >
                <Video className="w-5 h-5" />
                <span>Start Consultation</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};