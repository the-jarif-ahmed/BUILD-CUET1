import React from 'react';
import { Target, TrendingUp, TrendingDown, Info, Zap, BookOpen, MessageSquare, ShieldCheck, Timer, Frown } from 'lucide-react';

export default function ScorecardDashboard({ result, metrics }) {
  if (!result || !metrics) return null;

  const { grammar_score, vocabulary_score, structural_clarity, language_confidence, feedback } = result;
  
  // Calculate overall score
  const overallScore = Math.round((grammar_score + vocabulary_score + structural_clarity + language_confidence) / 4);

  const getScoreColor = (score) => {
    if (score >= 90) return 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10';
    if (score >= 70) return 'text-blue-400 border-blue-400/30 bg-blue-400/10';
    if (score >= 50) return 'text-yellow-400 border-yellow-400/30 bg-yellow-400/10';
    return 'text-red-400 border-red-400/30 bg-red-400/10';
  };

  const getBarColor = (score) => {
    if (score >= 90) return 'bg-emerald-500';
    if (score >= 70) return 'bg-blue-500';
    if (score >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const ScoreBar = ({ label, score, icon: Icon }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <div className="flex items-center gap-2 text-slate-300">
          <Icon className="w-4 h-4 text-slate-500" />
          {label}
        </div>
        <span className="font-semibold text-slate-200">{score}%</span>
      </div>
      <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
        <div 
          className={`h-full rounded-full transition-all duration-1000 ${getBarColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      
      {/* Top Row: Overall Score & Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Overall Score Badge */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 pointer-events-none" />
          <h3 className="text-sm font-medium text-slate-400 mb-4 z-10">Overall Communication</h3>
          <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center text-4xl font-bold shadow-2xl transition-all duration-500 z-10 ${getScoreColor(overallScore)}`}>
            {overallScore}
          </div>
        </div>

        {/* Delivery Metrics */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 flex flex-col justify-center space-y-6 relative">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <Timer className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Speaking Pace</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-slate-200">{metrics.wpm}</span>
                <span className="text-xs text-slate-500">WPM</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-orange-500/10 rounded-xl">
              <Frown className="w-6 h-6 text-orange-400" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-slate-400 mb-2 flex items-center justify-between">
                Filler Words <span className="text-xs bg-orange-500/20 text-orange-300 px-2 py-0.5 rounded-full">{metrics.totalFillerCount} Total</span>
              </p>
              {metrics.fillerWords.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {metrics.fillerWords.map((item, idx) => (
                    <span key={idx} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded-md border border-white/5">
                      "{item.word}" <span className="text-slate-500 ml-1">x{item.count}</span>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-emerald-400 flex items-center gap-1">
                  <Target className="w-4 h-4" /> No filler words detected!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Score Breakdown */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
        <h3 className="text-sm font-medium text-slate-400 mb-6">Language Metrics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
          <ScoreBar label="Grammar" score={grammar_score} icon={BookOpen} />
          <ScoreBar label="Vocabulary" score={vocabulary_score} icon={Zap} />
          <ScoreBar label="Structural Clarity" score={structural_clarity} icon={MessageSquare} />
          <ScoreBar label="Language Confidence" score={language_confidence} icon={ShieldCheck} />
        </div>
      </div>

      {/* Bottom Row: AI Feedback */}
      <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6">
        <h3 className="text-sm font-medium text-slate-400 mb-4 flex items-center gap-2">
          <Info className="w-4 h-4" /> Actionable Feedback
        </h3>
        <div className="space-y-3">
          {feedback && feedback.map((item, idx) => {
            let itemClass = '';
            let Icon = Info;
            if (item.type === 'strength') {
              itemClass = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300';
              Icon = TrendingUp;
            } else if (item.type === 'improvement') {
              itemClass = 'bg-blue-500/10 border-blue-500/20 text-blue-300';
              Icon = TrendingDown;
            } else if (item.type === 'hedging') {
              itemClass = 'bg-yellow-500/10 border-yellow-500/20 text-yellow-300';
              Icon = Target;
            } else {
              itemClass = 'bg-slate-800 border-slate-700 text-slate-300';
            }

            return (
              <div key={idx} className={`p-4 rounded-xl border flex items-start gap-3 ${itemClass}`}>
                <Icon className="w-5 h-5 shrink-0 mt-0.5 opacity-70" />
                <p className="text-sm leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
