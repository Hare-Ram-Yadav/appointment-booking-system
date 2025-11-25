import React, { useState } from 'react';
import { Doctor, User, Appointment } from '../types';
import { Plus, Trash2, Calendar, User as UserIcon, CheckCircle, CreditCard, IndianRupee } from 'lucide-react';

interface AdminDashboardProps {
  doctors: Doctor[];
  patients: User[];
  appointments: Appointment[];
  onAddDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (id: string) => void;
  onDeleteUser: (id: string) => void;
  onDeleteAppointment: (id: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  doctors, patients, appointments, onAddDoctor, onDeleteDoctor, onDeleteUser, onDeleteAppointment
}) => {
  const [activeTab, setActiveTab] = useState<'doctors' | 'patients' | 'bookings'>('doctors');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Doctor Form State
  const [newDoc, setNewDoc] = useState<Partial<Doctor>>({
    name: '', specialty: '', gender: 'Male', consultationFee: 500, experience: 0, image: 'https://picsum.photos/200/200'
  });

  const handleAddDoctor = () => {
    if (!newDoc.name || !newDoc.specialty) return;
    
    const doctor: Doctor = {
      id: Math.random().toString(36).substr(2, 9),
      name: newDoc.name,
      specialty: newDoc.specialty,
      gender: newDoc.gender as 'Male' | 'Female' || 'Male',
      consultationFee: newDoc.consultationFee || 500,
      experience: newDoc.experience || 1,
      rating: 5.0,
      image: newDoc.image || 'https://picsum.photos/200/200',
      availableSlots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM']
    };
    
    onAddDoctor(doctor);
    setIsAddModalOpen(false);
    setNewDoc({ name: '', specialty: '', gender: 'Male', consultationFee: 500, experience: 0 });
  };

  const getDoctorRevenue = (doctorId: string, fee: number) => {
    const count = appointments.filter(a => a.doctorId === doctorId).length;
    return count * fee;
  };

  return (
    <div className="pb-20 space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-500">Manage your platform resources</p>
        </div>
        <div className="bg-primary/10 p-2 rounded-lg text-primary font-bold px-4">
          ADMIN
        </div>
      </div>

      <div className="flex space-x-4 border-b border-gray-200 overflow-x-auto">
        <button onClick={() => setActiveTab('doctors')} className={`pb-2 px-4 whitespace-nowrap ${activeTab === 'doctors' ? 'border-b-2 border-primary text-primary font-semibold' : 'text-gray-500'}`}>Doctors</button>
        <button onClick={() => setActiveTab('patients')} className={`pb-2 px-4 whitespace-nowrap ${activeTab === 'patients' ? 'border-b-2 border-primary text-primary font-semibold' : 'text-gray-500'}`}>Patients</button>
        <button onClick={() => setActiveTab('bookings')} className={`pb-2 px-4 whitespace-nowrap ${activeTab === 'bookings' ? 'border-b-2 border-primary text-primary font-semibold' : 'text-gray-500'}`}>Transactions & Bookings</button>
      </div>

      {activeTab === 'doctors' && (
        <div className="space-y-4">
          <button onClick={() => setIsAddModalOpen(true)} className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-green-700">
            <Plus className="w-4 h-4" />
            <span>Add Doctor</span>
          </button>

          <div className="grid gap-4">
            {doctors.map(doc => (
              <div key={doc.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img src={doc.image} alt={doc.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h3 className="font-bold">Dr. {doc.name}</h3>
                    <p className="text-sm text-gray-500">{doc.specialty} • {doc.gender}</p>
                    <div className="flex items-center space-x-3 mt-1">
                      <p className="text-xs text-primary">{doc.availableSlots.length} Slots Available</p>
                      <span className="text-xs text-gray-300">|</span>
                      <p className="text-xs font-semibold text-green-600 flex items-center">
                         Revenue: <IndianRupee className="w-3 h-3 ml-1" /> {getDoctorRevenue(doc.id, doc.consultationFee)}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button onClick={() => onDeleteDoctor(doc.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-5 h-5" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'patients' && (
        <div className="space-y-4">
          <div className="grid gap-4">
            {patients.length === 0 && <p className="text-gray-500">No patients registered.</p>}
            {patients.map(p => (
              <div key={p.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-gray-500" />
                  </div>
                  <div>
                    <h3 className="font-bold">{p.name}</h3>
                    <p className="text-sm text-gray-500">{p.email}</p>
                  </div>
                </div>
                <button onClick={() => onDeleteUser(p.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><Trash2 className="w-5 h-5" /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="space-y-4">
          {appointments.length === 0 && <p className="text-gray-500">No appointments found.</p>}
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white rounded-xl shadow-sm border border-gray-100 text-sm">
                <thead>
                    <tr className="bg-gray-50 border-b border-gray-100">
                        <th className="py-3 px-4 text-left font-semibold text-gray-600">Patient</th>
                        <th className="py-3 px-4 text-left font-semibold text-gray-600">Doctor</th>
                        <th className="py-3 px-4 text-left font-semibold text-gray-600">Date/Time</th>
                        <th className="py-3 px-4 text-left font-semibold text-gray-600">Transaction ID</th>
                        <th className="py-3 px-4 text-left font-semibold text-gray-600">Status</th>
                        <th className="py-3 px-4 text-left font-semibold text-gray-600">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {appointments.map(appt => (
                        <tr key={appt.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50">
                            <td className="py-3 px-4">{appt.patientName}</td>
                            <td className="py-3 px-4">Dr. {appt.doctorName}</td>
                            <td className="py-3 px-4">{new Date(appt.date).toLocaleDateString()} {appt.time}</td>
                            <td className="py-3 px-4 font-mono text-xs">
                                {appt.transactionId ? (
                                    <span className="bg-yellow-50 text-yellow-800 px-2 py-1 rounded border border-yellow-200">
                                        {appt.transactionId}
                                    </span>
                                ) : (
                                    <span className="text-gray-400">N/A</span>
                                )}
                            </td>
                            <td className="py-3 px-4">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${appt.status === 'upcoming' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                                    {appt.status}
                                </span>
                            </td>
                            <td className="py-3 px-4">
                                <button 
                                    onClick={() => onDeleteAppointment(appt.id)}
                                    className="p-1.5 text-red-500 hover:bg-red-50 rounded transition-colors"
                                    title="Delete Booking (Incorrect Transaction ID)"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Doctor Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold mb-4">Add New Doctor</h3>
            <div className="space-y-3">
              <input placeholder="Name (e.g. Sharma)" className="w-full p-2 border rounded" value={newDoc.name} onChange={e => setNewDoc({...newDoc, name: e.target.value})} />
              <input placeholder="Specialty (e.g. Cardiology)" className="w-full p-2 border rounded" value={newDoc.specialty} onChange={e => setNewDoc({...newDoc, specialty: e.target.value})} />
              <select className="w-full p-2 border rounded" value={newDoc.gender} onChange={e => setNewDoc({...newDoc, gender: e.target.value as any})}>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              <input type="number" placeholder="Experience (Years)" className="w-full p-2 border rounded" value={newDoc.experience} onChange={e => setNewDoc({...newDoc, experience: parseInt(e.target.value)})} />
              <input type="number" placeholder="Fee (INR)" className="w-full p-2 border rounded" value={newDoc.consultationFee} onChange={e => setNewDoc({...newDoc, consultationFee: parseInt(e.target.value)})} />
              <div className="flex justify-end space-x-2 mt-4">
                <button onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-gray-600">Cancel</button>
                <button onClick={handleAddDoctor} className="px-4 py-2 bg-primary text-white rounded">Save Doctor</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};