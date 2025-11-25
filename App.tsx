import React, { useState } from 'react';
import { ViewState, Doctor, Appointment, User, LabTest, LabBooking } from './types';
import { Navigation } from './components/Navigation';
import { DoctorList } from './components/DoctorList';
import { LabList } from './components/LabList';
import { AIConsultation } from './components/AIConsultation';
import { BookingModal } from './components/BookingModal';
import { VideoCall } from './components/VideoCall';
import { DoctorChat } from './components/DoctorChat';
import { Auth } from './components/Auth';
import { AdminDashboard } from './components/AdminDashboard';
import { DoctorDashboard } from './components/DoctorDashboard';
import { Video, Calendar, Activity, Trash2, TestTube, Bug } from 'lucide-react';

// --- MOCK DATA INITIALIZATION ---
// Expanded to 20 Doctors
const initialDoctors: Doctor[] = [
  { id: 'd1', name: 'Sharma', specialty: 'Cardiologist', gender: 'Male', rating: 4.8, experience: 12, consultationFee: 800, image: 'https://picsum.photos/200/200?random=1', availableSlots: ['10:00 AM', '02:00 PM', '04:30 PM'] },
  { id: 'd2', name: 'Patel', specialty: 'Dermatologist', gender: 'Female', rating: 4.6, experience: 8, consultationFee: 500, image: 'https://picsum.photos/200/200?random=2', availableSlots: ['11:00 AM', '03:15 PM'] },
  { id: 'd3', name: 'Gupta', specialty: 'General Physician', gender: 'Male', rating: 4.9, experience: 15, consultationFee: 400, image: 'https://picsum.photos/200/200?random=3', availableSlots: ['09:30 AM', '01:00 PM', '05:00 PM'] },
  { id: 'd4', name: 'Reddy', specialty: 'Psychiatrist', gender: 'Female', rating: 4.7, experience: 10, consultationFee: 1200, image: 'https://picsum.photos/200/200?random=4', availableSlots: ['04:00 PM', '06:00 PM'] },
  { id: 'd5', name: 'Kumar', specialty: 'Neurologist', gender: 'Male', rating: 4.9, experience: 20, consultationFee: 1500, image: 'https://picsum.photos/200/200?random=5', availableSlots: ['10:00 AM', '11:00 AM'] },
  { id: 'd6', name: 'Singh', specialty: 'Orthopedic', gender: 'Male', rating: 4.5, experience: 9, consultationFee: 900, image: 'https://picsum.photos/200/200?random=6', availableSlots: ['09:00 AM', '12:00 PM'] },
  { id: 'd7', name: 'Verma', specialty: 'Pediatrician', gender: 'Female', rating: 4.8, experience: 11, consultationFee: 600, image: 'https://picsum.photos/200/200?random=7', availableSlots: ['02:00 PM', '04:00 PM'] },
  { id: 'd8', name: 'Iyer', specialty: 'ENT Specialist', gender: 'Female', rating: 4.6, experience: 7, consultationFee: 550, image: 'https://picsum.photos/200/200?random=8', availableSlots: ['11:30 AM', '05:30 PM'] },
  { id: 'd9', name: 'Das', specialty: 'Dentist', gender: 'Male', rating: 4.7, experience: 14, consultationFee: 400, image: 'https://picsum.photos/200/200?random=9', availableSlots: ['10:00 AM', '06:00 PM'] },
  { id: 'd10', name: 'Malhotra', specialty: 'Gynecologist', gender: 'Female', rating: 4.9, experience: 18, consultationFee: 1000, image: 'https://picsum.photos/200/200?random=10', availableSlots: ['01:00 PM', '03:00 PM'] },
  { id: 'd11', name: 'Rao', specialty: 'Cardiologist', gender: 'Male', rating: 4.5, experience: 10, consultationFee: 850, image: 'https://picsum.photos/200/200?random=11', availableSlots: ['09:00 AM'] },
  { id: 'd12', name: 'Joshi', specialty: 'General Physician', gender: 'Female', rating: 4.4, experience: 5, consultationFee: 350, image: 'https://picsum.photos/200/200?random=12', availableSlots: ['10:00 AM', '11:00 AM', '12:00 PM'] },
  { id: 'd13', name: 'Khan', specialty: 'Psychiatrist', gender: 'Male', rating: 4.8, experience: 13, consultationFee: 1100, image: 'https://picsum.photos/200/200?random=13', availableSlots: ['05:00 PM'] },
  { id: 'd14', name: 'Nair', specialty: 'Dermatologist', gender: 'Female', rating: 4.7, experience: 9, consultationFee: 600, image: 'https://picsum.photos/200/200?random=14', availableSlots: ['03:00 PM', '04:00 PM'] },
  { id: 'd15', name: 'Bose', specialty: 'Ophthalmologist', gender: 'Male', rating: 4.6, experience: 12, consultationFee: 700, image: 'https://picsum.photos/200/200?random=15', availableSlots: ['10:00 AM', '02:00 PM'] },
  { id: 'd16', name: 'Mehta', specialty: 'Orthopedic', gender: 'Male', rating: 4.5, experience: 8, consultationFee: 950, image: 'https://picsum.photos/200/200?random=16', availableSlots: ['09:30 AM'] },
  { id: 'd17', name: 'Chopra', specialty: 'Oncologist', gender: 'Female', rating: 4.9, experience: 22, consultationFee: 2000, image: 'https://picsum.photos/200/200?random=17', availableSlots: ['11:00 AM'] },
  { id: 'd18', name: 'Desai', specialty: 'Pediatrician', gender: 'Male', rating: 4.6, experience: 6, consultationFee: 500, image: 'https://picsum.photos/200/200?random=18', availableSlots: ['04:00 PM', '06:00 PM'] },
  { id: 'd19', name: 'Reddy', specialty: 'Gastroenterologist', gender: 'Female', rating: 4.8, experience: 16, consultationFee: 1200, image: 'https://picsum.photos/200/200?random=19', availableSlots: ['10:30 AM'] },
  { id: 'd20', name: 'Menon', specialty: 'Urologist', gender: 'Male', rating: 4.7, experience: 14, consultationFee: 1300, image: 'https://picsum.photos/200/200?random=20', availableSlots: ['02:00 PM'] },
];

const initialLabs: LabTest[] = [
  { id: 'l1', name: 'Full Body Checkup', description: 'Complete blood count, liver function, kidney function, and blood sugar.', price: 1499, type: 'HOME_COLLECTION', turnaroundTime: '24 Hours' },
  { id: 'l2', name: 'Thyroid Profile', description: 'T3, T4, and TSH levels.', price: 599, type: 'HOME_COLLECTION', turnaroundTime: '12 Hours' },
  { id: 'l3', name: 'X-Ray Chest', description: 'Digital X-ray for chest infection or fracture.', price: 400, type: 'VISIT', turnaroundTime: '2 Hours' },
  { id: 'l4', name: 'Online Mental Health Assessment', description: 'Detailed AI and Doctor verified psychological assessment.', price: 999, type: 'ONLINE', turnaroundTime: 'Instant' },
];

const initialUsers: User[] = [
  { id: 'u1', email: 'admin@edoc.com', password: '123', name: 'Super Admin', role: 'ADMIN' },
  { id: 'u2', email: 'doctor@edoc.com', password: '123', name: 'Dr. Sharma', role: 'DOCTOR', doctorId: 'd1' }, 
  { id: 'u3', email: 'patient@edoc.com', password: '123', name: 'John Doe', role: 'PATIENT' },
];

const App: React.FC = () => {
  // --- STATE ---
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [doctors, setDoctors] = useState<Doctor[]>(initialDoctors);
  const [labTests, setLabTests] = useState<LabTest[]>(initialLabs);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [labBookings, setLabBookings] = useState<LabBooking[]>([]);
  
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.AUTH);
  
  // Booking State
  const [selectedItem, setSelectedItem] = useState<Doctor | LabTest | null>(null);
  const [bookingType, setBookingType] = useState<'DOCTOR' | 'LAB'>('DOCTOR');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [activeCallAppointment, setActiveCallAppointment] = useState<Appointment | null>(null);

  // Chat State
  const [activeChatDoctor, setActiveChatDoctor] = useState<Doctor | null>(null);

  // --- HANDLERS ---

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'ADMIN') setCurrentView(ViewState.ADMIN_DASHBOARD);
    else if (user.role === 'DOCTOR') setCurrentView(ViewState.DOCTOR_DASHBOARD);
    else setCurrentView(ViewState.HOME);
  };

  const handleRegister = (newUser: User) => {
    setUsers([...users, newUser]);
    handleLogin(newUser);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView(ViewState.AUTH);
  };

  const handleBookDoctor = (doctor: Doctor) => {
    setSelectedItem(doctor);
    setBookingType('DOCTOR');
    setIsBookingOpen(true);
  };

  const handleChatDoctor = (doctor: Doctor) => {
    setActiveChatDoctor(doctor);
    setCurrentView(ViewState.DOCTOR_CHAT);
  };

  const handleBookLab = (lab: LabTest) => {
    setSelectedItem(lab);
    setBookingType('LAB');
    setIsBookingOpen(true);
  };

  const handleBookingConfirm = (itemId: string, date: string, time: string, transactionId: string) => {
    if (!currentUser) return;

    if (bookingType === 'DOCTOR') {
      const doctor = doctors.find(d => d.id === itemId);
      if (!doctor) return;

      const newAppointment: Appointment = {
        id: Math.random().toString(36).substr(2, 9),
        doctorId: doctor.id,
        patientId: currentUser.id,
        patientName: currentUser.name,
        doctorName: doctor.name,
        doctorSpecialty: doctor.specialty,
        date,
        time,
        status: 'upcoming',
        paymentStatus: 'completed',
        meetLink: `meet-${Math.random().toString(36).substr(2, 9)}`,
        transactionId
      };
      setAppointments(prev => [...prev, newAppointment]);
      setCurrentView(ViewState.APPOINTMENTS);

    } else {
      const lab = labTests.find(l => l.id === itemId);
      if (!lab) return;

      const newLabBooking: LabBooking = {
        id: Math.random().toString(36).substr(2, 9),
        testId: lab.id,
        testName: lab.name,
        patientId: currentUser.id,
        patientName: currentUser.name,
        date,
        status: 'confirmed',
        paymentStatus: 'completed',
        transactionId
      };
      setLabBookings(prev => [...prev, newLabBooking]);
      alert("Lab Test Booked Successfully! You can view details in your profile.");
      setCurrentView(ViewState.HOME);
    }
    
    setIsBookingOpen(false);
  };

  const handleDeleteAccount = () => {
    if (!currentUser) return;
    if (confirm("Are you sure you want to delete your account? This cannot be undone.")) {
      setUsers(users.filter(u => u.id !== currentUser.id));
      handleLogout();
    }
  };

  // --- ADMIN HANDLERS ---
  const handleAddDoctor = (newDoc: Doctor) => {
    setDoctors([...doctors, newDoc]);
    const newDocUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: `Dr. ${newDoc.name}`,
      email: `${newDoc.name.toLowerCase().replace(/\s/g, '')}@edoc.com`,
      password: '123',
      role: 'DOCTOR',
      doctorId: newDoc.id
    };
    setUsers([...users, newDocUser]);
  };

  const handleDeleteDoctor = (id: string) => {
    setDoctors(doctors.filter(d => d.id !== id));
    setUsers(users.filter(u => u.doctorId !== id));
  };

  const handleDeleteUser = (id: string) => {
    setUsers(users.filter(u => u.id !== id));
  };

  const handleDeleteAppointment = (id: string) => {
    if(confirm("Are you sure you want to delete this appointment? This action is useful if the transaction ID is invalid.")) {
        setAppointments(appointments.filter(a => a.id !== id));
    }
  };

  // --- RENDER LOGIC ---

  if (activeCallAppointment) {
    return (
      <VideoCall 
        appointment={activeCallAppointment} 
        onEndCall={() => setActiveCallAppointment(null)} 
      />
    );
  }

  if (currentView === ViewState.AUTH || !currentUser) {
    return <Auth onLogin={handleLogin} users={users} onRegister={handleRegister} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case ViewState.HOME:
        return (
          <div className="space-y-8 pb-20">
            <section className="bg-gradient-to-r from-primary to-blue-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10 max-w-lg">
                <h1 className="text-3xl md:text-5xl font-bold mb-4">Welcome back, {currentUser.name}</h1>
                <p className="text-blue-100 text-lg mb-8">Consult top doctors via video call, book lab tests online, and manage your health.</p>
                <div className="flex space-x-4">
                  <button onClick={() => setCurrentView(ViewState.DOCTORS)} className="bg-white text-primary px-6 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors">Find a Doctor</button>
                  <button onClick={() => setCurrentView(ViewState.LABS)} className="bg-teal-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-teal-600 transition-colors">Book Lab Test</button>
                </div>
              </div>
              <Activity className="absolute right-[-20px] bottom-[-20px] w-64 h-64 text-white/10" />
            </section>

            <section>
              <h2 className="text-xl font-bold text-gray-800 mb-4 px-2">Services</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div onClick={() => setCurrentView(ViewState.DOCTORS)} className="cursor-pointer bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Video className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Book Appointment</h3>
                  <p className="text-gray-500 text-sm">Filter by disease, specialty or gender.</p>
                </div>
                <div onClick={() => setCurrentView(ViewState.LABS)} className="cursor-pointer bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                    <TestTube className="w-6 h-6 text-teal-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Lab Tests</h3>
                  <p className="text-gray-500 text-sm">Home collection and online reports.</p>
                </div>
                <div onClick={() => setCurrentView(ViewState.CONSULTATION)} className="cursor-pointer bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                    <Activity className="w-6 h-6 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">AI Symptom Check</h3>
                  <p className="text-gray-500 text-sm">Unsure what specialty you need? Ask AI.</p>
                </div>
              </div>
            </section>
          </div>
        );

      case ViewState.DOCTORS:
        return (
          <div className="pb-20">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 px-4">Find Your Specialist</h2>
            <DoctorList doctors={doctors} onBook={handleBookDoctor} onChat={handleChatDoctor} />
          </div>
        );
      
      case ViewState.DOCTOR_CHAT:
        if (!activeChatDoctor) return null;
        return (
            <div className="pb-20">
                <DoctorChat doctor={activeChatDoctor} onBack={() => setCurrentView(ViewState.DOCTORS)} />
            </div>
        );

      case ViewState.LABS:
        return (
           <div className="pb-20">
              <LabList labs={labTests} onBook={handleBookLab} />
           </div>
        );

      case ViewState.CONSULTATION:
        return <div className="pb-20 h-full"><AIConsultation /></div>;

      case ViewState.APPOINTMENTS:
        const myAppts = appointments.filter(a => a.patientId === currentUser.id);
        return (
          <div className="pb-20 max-w-4xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">My Appointments</h2>
            {myAppts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No appointments scheduled yet.</p>
                <button onClick={() => setCurrentView(ViewState.DOCTORS)} className="mt-4 text-primary font-medium hover:underline">Book your first visit</button>
              </div>
            ) : (
              <div className="space-y-4">
                {myAppts.map(appt => (
                  <div key={appt.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-bold uppercase">{appt.status}</span>
                        {appt.transactionId && <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded-full font-bold">Paid</span>}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">Dr. {appt.doctorName}</h3>
                      <p className="text-gray-500">{appt.doctorSpecialty}</p>
                      <div className="flex items-center mt-2 text-sm font-medium text-gray-700">
                        <Calendar className="w-4 h-4 mr-2 text-primary" />
                        {new Date(appt.date).toLocaleDateString()} at {appt.time}
                      </div>
                    </div>
                    <button 
                      onClick={() => setActiveCallAppointment(appt)}
                      className="bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-sky-600 transition-colors shadow-lg shadow-primary/30 flex items-center justify-center space-x-2"
                    >
                      <Video className="w-5 h-5" />
                      <span>Join Call</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case ViewState.ADMIN_DASHBOARD:
        if (currentUser.role !== 'ADMIN') return null;
        return (
          <AdminDashboard 
            doctors={doctors}
            patients={users.filter(u => u.role === 'PATIENT')}
            appointments={appointments}
            onAddDoctor={handleAddDoctor}
            onDeleteDoctor={handleDeleteDoctor}
            onDeleteUser={handleDeleteUser}
            onDeleteAppointment={handleDeleteAppointment}
          />
        );

      case ViewState.DOCTOR_DASHBOARD:
        if (currentUser.role !== 'DOCTOR') return null;
        const currentDoctorProfile = doctors.find(d => d.id === currentUser.doctorId);
        return (
          <DoctorDashboard 
            doctor={currentDoctorProfile}
            patients={users.filter(u => u.role === 'PATIENT')}
            appointments={appointments}
            onJoinCall={(appt) => setActiveCallAppointment(appt)}
          />
        );

      case ViewState.PROFILE:
        return (
          <div className="pb-20 max-w-2xl mx-auto px-4">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
              <div className="space-y-4">
                <div>
                   <label className="text-sm text-gray-500">Full Name</label>
                   <p className="text-lg font-medium">{currentUser.name}</p>
                </div>
                <div>
                   <label className="text-sm text-gray-500">Email Address</label>
                   <p className="text-lg font-medium">{currentUser.email}</p>
                </div>
                
                {labBookings.length > 0 && (
                   <div className="pt-4 border-t border-gray-100">
                      <h3 className="font-bold text-gray-900 mb-3">Lab Booking History</h3>
                      <div className="space-y-2">
                         {labBookings.map(lb => (
                             <div key={lb.id} className="text-sm bg-gray-50 p-2 rounded flex justify-between">
                                 <span>{lb.testName}</span>
                                 <span className="text-gray-500">{new Date(lb.date).toLocaleDateString()}</span>
                             </div>
                         ))}
                      </div>
                   </div>
                )}

                <div className="pt-8 border-t border-gray-100">
                  <button onClick={handleDeleteAccount} className="w-full text-red-500 border border-red-200 bg-red-50 py-3 rounded-xl font-semibold hover:bg-red-100 flex items-center justify-center space-x-2">
                    <Trash2 className="w-5 h-5" />
                    <span>Delete Account</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <header className="bg-white shadow-sm sticky top-0 z-40 md:hidden">
        <div className="px-4 h-16 flex items-center justify-between">
           <div className="flex items-center space-x-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Video className="text-white w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-slate-800">MediConnect</span>
            <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600">{currentUser.role}</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto pt-6 px-4 md:pt-24 md:px-8 flex-grow w-full">
        {renderContent()}
      </main>

      {/* Floating Support Button */}
      {currentUser && (
        <a 
          href="mailto:kk3163019@gmail.com?subject=Bug Report - MediConnect AI" 
          className="fixed bottom-20 right-4 md:bottom-8 md:right-8 bg-slate-900 text-white p-4 rounded-full shadow-lg hover:bg-slate-800 transition-transform hover:scale-105 z-50 flex items-center justify-center group"
          title="Report Bug / Support"
        >
          <Bug className="w-6 h-6" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out whitespace-nowrap group-hover:ml-2">Report Bug</span>
        </a>
      )}

      {/* Footer with Credits */}
      <footer className="bg-slate-900 text-slate-400 py-8 mt-auto mb-16 md:mb-0">
          <div className="max-w-7xl mx-auto px-4 text-center">
             <p className="text-sm">
                &copy; {new Date().getFullYear()} MediConnect AI. All rights reserved.
             </p>
             <p className="mt-2 font-medium text-slate-300">
                Created by <span className="text-white">Krishna</span>, <span className="text-white">Hareram</span>, and <span className="text-white">Chandu</span>
             </p>
          </div>
      </footer>

      <Navigation 
        currentView={currentView} 
        userRole={currentUser.role}
        onNavigate={setCurrentView} 
        onLogout={handleLogout}
      />
      
      <BookingModal 
        item={selectedItem}
        type={bookingType}
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        onConfirm={handleBookingConfirm} 
      />
    </div>
  );
};

export default App;