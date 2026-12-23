import React, { useState, useRef, useEffect } from 'react';
import { Mic, Square, Upload, FileAudio, AlertCircle } from 'lucide-react';

const MAX_RECORDING_TIME = 30;

export default function AudioCapture({ onComplete, onFileUpload, disabled }) {
  const [isRecording, setIsRecording] = useState(false);
  const [timeLeft, setTimeLeft] = useState(MAX_RECORDING_TIME);
  const [interimTranscript, setInterimTranscript] = useState('');
  
  const recognitionRef = useRef(null);
  const transcriptRef = useRef('');
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    // Initialize SpeechRecognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      
      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        let interim = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interim += event.results[i][0].transcript;
          }
        }
        
        if (finalTranscript) {
          transcriptRef.current += finalTranscript + ' ';
        }
        setInterimTranscript(interim);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error", event.error);
      };
    }
    
    return () => {
      stopRecording(false);
    };
  }, []);

  const startRecording = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in this browser. Please use Chrome.");
      return;
    }
    
    transcriptRef.current = '';
    setInterimTranscript('');
    setTimeLeft(MAX_RECORDING_TIME);
    setIsRecording(true);
    startTimeRef.current = Date.now();
    
    recognitionRef.current.start();
    
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopRecording(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopRecording = (submit = true) => {
    if (!isRecording) return;
    
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (recognitionRef.current) recognitionRef.current.stop();
    
    if (submit && startTimeRef.current) {
      const duration = (Date.now() - startTimeRef.current) / 1000;
      // We append any leftover interim text if final wasn't triggered
      const finalResult = (transcriptRef.current + interimTranscript).trim();
      onComplete(finalResult, duration);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (onFileUpload) {
        onFileUpload(file);
      } else {
        alert("Note: Natively transcribing uploaded files is not supported by the Web Speech API. Please use the microphone for AI analysis.");
        onComplete("", 0);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-slate-700/50 rounded-2xl bg-slate-900/20">
        
        {/* Timer UI */}
        <div className="text-3xl font-mono font-bold text-slate-200 mb-6 flex items-center gap-3">
          {isRecording && <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse-fast"></div>}
          00:{timeLeft.toString().padStart(2, '0')}
        </div>

        {/* Record Button */}
        <button
          onClick={isRecording ? () => stopRecording(true) : startRecording}
          disabled={disabled}
          className={`relative group flex items-center justify-center w-20 h-20 rounded-full transition-all duration-300 ${
            isRecording 
              ? 'bg-red-500/10 hover:bg-red-500/20 border border-red-500/50' 
              : 'bg-indigo-500 hover:bg-indigo-600 shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:shadow-[0_0_40px_rgba(99,102,241,0.5)]'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isRecording ? (
            <Square className="w-8 h-8 text-red-500 fill-current" />
          ) : (
            <Mic className="w-8 h-8 text-white" />
          )}
          
          {/* Ripple Effect when recording */}
          {isRecording && (
            <div className="absolute inset-0 rounded-full border border-red-500/50 animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
          )}
        </button>
        
        <p className="mt-4 text-sm font-medium text-slate-400">
          {isRecording ? 'Recording... Click to stop' : 'Record Introduction (Max 30s)'}
        </p>

      </div>

      <div className="relative">
        <div className="absolute inset-0 flex items-center" aria-hidden="true">
          <div className="w-full border-t border-slate-800"></div>
        </div>
        <div className="relative flex justify-center text-sm font-medium leading-6">
          <span className="bg-slate-900/50 px-6 text-slate-500 backdrop-blur-xl">Or upload audio</span>
        </div>
      </div>

      <div>
        <label className={`flex flex-col items-center justify-center w-full h-24 border-2 border-slate-700/50 border-dashed rounded-xl hover:bg-slate-800/50 transition-colors ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            <Upload className="w-6 h-6 mb-2 text-slate-400" />
            <p className="text-xs text-slate-500"><span className="font-semibold text-indigo-400">Click to upload</span> or drag and drop</p>
            <p className="text-[10px] text-slate-600 mt-1">.mp3, .m4a, .amr</p>
          </div>
          <input 
            type="file" 
            className="hidden" 
            accept=".mp3,.m4a,.amr" 
            onChange={handleFileUpload}
            disabled={disabled || isRecording}
          />
        </label>
      </div>

      {isRecording && interimTranscript && (
        <div className="p-4 bg-slate-950/50 rounded-xl border border-white/5 h-24 overflow-hidden relative">
           <p className="text-sm text-slate-400 italic">
             "{interimTranscript}..."
           </p>
           <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-slate-950/50 to-transparent pointer-events-none"></div>
        </div>
      )}
    </div>
  );
}
