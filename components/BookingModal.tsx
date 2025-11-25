import React, { useState } from 'react';
import { Doctor, LabTest } from '../types';
import { X, CheckCircle, CreditCard, Loader2, Copy } from 'lucide-react';

interface BookingModalProps {
  item: Doctor | LabTest | null;
  type: 'DOCTOR' | 'LAB';
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (itemId: string, date: string, time: string, transactionId: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ item, type, isOpen, onClose, onConfirm }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [transactionId, setTransactionId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen || !item) return null;

  const isDoctor = type === 'DOCTOR';
  const fee = isDoctor ? (item as Doctor).consultationFee : (item as LabTest).price;

  const handlePaymentSubmit = () => {
    if (!transactionId) return;
    setIsProcessing(true);
    // Simulate admin verification delay
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
    }, 1500);
  };

  const handleFinalize = () => {
    onConfirm(item.id, selectedDate, selectedTime || 'N/A', transactionId);
    // Reset state after closing
    setTimeout(() => {
      setStep(1);
      setSelectedDate('');
      setSelectedTime('');
      setTransactionId('');
    }, 500);
  };

  // Generate mock future dates
  const dates = Array.from({ length: 5 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d.toISOString().split('T')[0];
  });

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-800">
            {step === 1 ? 'Select Slot' : step === 2 ? 'Payment' : 'Booking Confirmed'}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                {isDoctor ? (
                  <img src={(item as Doctor).image} alt={item.name} className="w-16 h-16 rounded-full object-cover" />
                ) : (
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 font-bold text-xl">
                    Lab
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-gray-900">{isDoctor ? `Dr. ${item.name}` : item.name}</h4>
                  <p className="text-sm text-gray-500">{isDoctor ? (item as Doctor).specialty : (item as LabTest).description}</p>
                  <p className="text-sm font-medium text-primary mt-1">Fee: ₹{fee}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
                <div className="grid grid-cols-3 gap-2">
                  {dates.map((date) => (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`py-2 px-1 text-xs rounded-lg border ${
                        selectedDate === date 
                        ? 'border-primary bg-primary/10 text-primary font-semibold' 
                        : 'border-gray-200 hover:border-primary/50 text-gray-600'
                      }`}
                    >
                      {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </button>
                  ))}
                </div>
              </div>

              {selectedDate && isDoctor && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Select Time</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(item as Doctor).availableSlots.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 text-sm rounded-lg border ${
                          selectedTime === time 
                          ? 'border-primary bg-primary/10 text-primary font-semibold' 
                          : 'border-gray-200 hover:border-primary/50 text-gray-600'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                disabled={!selectedDate || (isDoctor && !selectedTime)}
                onClick={() => setStep(2)}
                className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-sky-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Proceed to Pay ₹{fee}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              {/* Custom UI mimicking the requested Screenshot */}
              <div className="bg-white border border-gray-200 rounded-xl shadow-lg p-6 flex flex-col items-center">
                 <div className="mb-4 flex items-center space-x-2">
                    <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
                        <div className="w-4 h-4 bg-white transform rotate-45"></div>
                    </div>
                    <span className="font-bold text-xl text-slate-800 tracking-tight">super.<span className="text-slate-900">money</span></span>
                 </div>
                 
                 <p className="text-sm text-gray-500 mb-4">Scan and Pay using any UPI app</p>

                 <div className="p-2 border-2 border-dashed border-gray-300 rounded-lg mb-4">
                     <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=8210763241@superyes&pn=KRISHNA%20KUMAR&am=${fee}&cu=INR`} 
                        alt="Payment QR" 
                        className="w-44 h-44"
                      />
                 </div>

                 <h3 className="font-bold text-lg text-slate-900 uppercase tracking-wide">KRISHNA KUMAR</h3>
                 <p className="text-sm text-gray-500 mt-1 flex items-center">
                   UPI ID : 8210763241@superyes 
                   <Copy className="w-3 h-3 ml-2 cursor-pointer text-gray-400" />
                 </p>
                 
                 <div className="mt-6 w-full pt-4 border-t border-gray-100 text-center">
                    <p className="text-[10px] text-gray-400">All rights reserved by super.money, 2024</p>
                 </div>
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Enter Transaction ID (UTR)</label>
                <input 
                  type="text" 
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="e.g. 430129312931"
                  className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary"
                />
                <p className="text-xs text-gray-500">
                  After payment, enter the 12-digit transaction ID from your UPI app so the doctor/admin can verify.
                </p>
              </div>

              <button
                onClick={handlePaymentSubmit}
                disabled={isProcessing || transactionId.length < 5}
                className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="w-5 h-5" />
                    <span>Submit Payment Details</span>
                  </>
                )}
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-6 space-y-4">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-gray-900">Payment Submitted!</h4>
                <p className="text-gray-500 mt-2">
                  Your transaction ID <span className="font-mono bg-gray-100 px-1 rounded">{transactionId}</span> has been sent for verification.
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  Your appointment is confirmed pending final admin approval.
                </p>
              </div>
              <button
                onClick={handleFinalize}
                className="w-full bg-primary text-white py-3 rounded-xl font-semibold hover:bg-sky-600 transition-all"
              >
                View Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};