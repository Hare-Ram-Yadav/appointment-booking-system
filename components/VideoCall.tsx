import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, Video, VideoOff, PhoneOff, User } from 'lucide-react';
import { Appointment } from '../types';

interface VideoCallProps {
  appointment: Appointment;
  onEndCall: () => void;
}

export const VideoCall: React.FC<VideoCallProps> = ({ appointment, onEndCall }) => {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCamOn, setIsCamOn] = useState(true);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Error accessing media devices:", err);
      }
    };

    startCamera();

    const timer = setInterval(() => setDuration(prev => prev + 1), 1000);

    return () => {
      clearInterval(timer);
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const toggleMic = () => {
    setIsMicOn(!isMicOn);
    // In a real app, you would toggle the track enabled state here
  };

  const toggleCam = () => {
    setIsCamOn(!isCamOn);
    // In a real app, you would toggle the video track here
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900 flex flex-col">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 p-4 z-10 flex justify-between items-center bg-gradient-to-b from-black/50 to-transparent">
        <div className="text-white">
          <h2 className="font-bold text-lg">Dr. {appointment.doctorName}</h2>
          <span className="text-sm opacity-80">{appointment.doctorSpecialty}</span>
        </div>
        <div className="bg-red-500/80 px-3 py-1 rounded-full text-white text-sm font-mono backdrop-blur-sm">
          {formatTime(duration)}
        </div>
      </div>

      {/* Main Video Area (Remote - Simulated) */}
      <div className="flex-1 relative flex items-center justify-center bg-slate-800">
        <img 
          src="https://picsum.photos/1200/800?grayscale" 
          className="absolute inset-0 w-full h-full object-cover opacity-60" 
          alt="Remote Doctor"
        />
        <div className="relative z-0 text-white flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-slate-700 flex items-center justify-center mb-4 border-4 border-slate-600">
            <User className="w-12 h-12" />
          </div>
          <p className="text-lg">Dr. {appointment.doctorName} is connected</p>
        </div>
      </div>

      {/* Local Video (Picture in Picture) */}
      <div className="absolute bottom-24 right-4 w-32 h-48 md:w-48 md:h-64 bg-black rounded-xl overflow-hidden shadow-2xl border-2 border-white/20">
        <video 
          ref={localVideoRef} 
          autoPlay 
          muted 
          playsInline 
          className={`w-full h-full object-cover ${!isCamOn ? 'hidden' : ''}`} 
        />
        {!isCamOn && (
          <div className="w-full h-full flex items-center justify-center bg-slate-800 text-white">
            <VideoOff className="w-8 h-8 opacity-50" />
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="h-20 bg-slate-900 flex items-center justify-center space-x-6 pb-4">
        <button 
          onClick={toggleMic}
          className={`p-4 rounded-full transition-all ${isMicOn ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
        >
          {isMicOn ? <Mic className="w-6 h-6" /> : <MicOff className="w-6 h-6" />}
        </button>

        <button 
          onClick={onEndCall}
          className="p-4 rounded-full bg-red-600 hover:bg-red-700 text-white transition-all transform hover:scale-110 shadow-lg shadow-red-600/30"
        >
          <PhoneOff className="w-8 h-8" />
        </button>

        <button 
          onClick={toggleCam}
          className={`p-4 rounded-full transition-all ${isCamOn ? 'bg-slate-700 hover:bg-slate-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}`}
        >
          {isCamOn ? <Video className="w-6 h-6" /> : <VideoOff className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
};
