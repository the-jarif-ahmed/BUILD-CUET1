import React, { useState, useEffect } from 'react';
import GroqKeyInput from './components/GroqKeyInput';
import AudioCapture from './components/AudioCapture';
import ScorecardDashboard from './components/ScorecardDashboard';
import { analyzeTranscript, transcribeAudioFile } from './lib/groq';
import { calculateMetrics } from './lib/metrics';
import { Mic2, Activity, Loader2 } from 'lucide-react';

function App() {
  const [groqKey, setGroqKey] = useState(localStorage.getItem('groq_api_key') || '');
  const [transcript, setTranscript] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [error, setError] = useState(null);

  const handleKeySave = (key) => {
    setGroqKey(key);
    localStorage.setItem('groq_api_key', key);
  };

  const processTranscriptAndAnalyze = async (text, durationSeconds) => {
    setTranscript(text);
    setError(null);
    setAnalysisResult(null);
    
    // Calculate basic metrics locally
    const computedMetrics = calculateMetrics(text, durationSeconds);
    setMetrics(computedMetrics);

    if (!text || text.trim().length === 0) {
      setError("No speech detected. Please try recording again.");
      return;
    }

    if (!groqKey) {
      setError("Please provide a Groq API Key to get the AI analysis.");
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeTranscript(text, groqKey);
      setAnalysisResult(result);
    } catch (err) {
      setError(err.message || "Failed to analyze transcript.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCaptureComplete = async (text, durationSeconds) => {
    await processTranscriptAndAnalyze(text, durationSeconds);
  };

  const handleFileUpload = async (file) => {
    if (!groqKey) {
      setError("Please provide a Groq API Key first to transcribe uploaded files.");
      return;
    }
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      // Get audio duration
      const audioUrl = URL.createObjectURL(file);
      const audio = new Audio(audioUrl);
      
      const duration = await new Promise((resolve) => {
        audio.addEventListener('loadedmetadata', () => {
          resolve(audio.duration);
        });
        audio.addEventListener('error', () => {
          resolve(30); // fallback duration if we can't parse it
        });
      });
      URL.revokeObjectURL(audioUrl);

      // Transcribe via Groq Whisper API
      const transcribedText = await transcribeAudioFile(file, groqKey);
      
      await processTranscriptAndAnalyze(transcribedText, duration);
    } catch (err) {
      setError(err.message || "Failed to transcribe uploaded file.");
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 font-sans selection:bg-indigo-500/30">
      <div className="max-w-5xl mx-auto space-y-8">
        
        {/* Header */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/20 rounded-xl border border-indigo-500/30">
              <Activity className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Vocalize AI
              </h1>
              <p className="text-sm text-slate-400">Self-Introduction Analyzer</p>
            </div>
          </div>
          <GroqKeyInput savedKey={groqKey} onSave={handleKeySave} />
        </header>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">
            {error}
          </div>
        )}

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-2xl">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Mic2 className="w-5 h-5 text-indigo-400" />
                Input
              </h2>
              <AudioCapture 
                onComplete={handleCaptureComplete} 
                onFileUpload={handleFileUpload}
                disabled={isAnalyzing} 
              />
            </div>

            {transcript && (
              <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 shadow-2xl">
                <h3 className="text-sm font-medium text-slate-400 mb-2">Transcript</h3>
                <p className="text-sm text-slate-300 leading-relaxed bg-slate-950/50 p-4 rounded-xl border border-white/5">
                  {transcript}
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-2">
            {isAnalyzing ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl shadow-2xl">
                <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
                <p className="text-slate-400 animate-pulse">Analyzing communication patterns...</p>
              </div>
            ) : analysisResult && metrics ? (
              <ScorecardDashboard result={analysisResult} metrics={metrics} />
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-900/30 border border-white/5 border-dashed rounded-2xl text-slate-500">
                <Activity className="w-12 h-12 mb-4 opacity-50" />
                <p>Record your introduction to see your analysis</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}

export default App;
