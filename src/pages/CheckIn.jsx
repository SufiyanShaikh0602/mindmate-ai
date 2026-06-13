import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MOOD_OPTIONS, getMoodMeta, analyzeJournal } from '../utils/aiEngine';
import { saveLog } from '../utils/storage';
import EmergencySupport from '../components/EmergencySupport';
import {
  Sparkles, AlertCircle, CheckCircle2, ArrowRight, PenLine,
} from 'lucide-react';

export default function CheckIn() {
  const navigate = useNavigate();
  const [mood, setMood] = useState(null);
  const [stress, setStress] = useState(5);
  const [energy, setEnergy] = useState(5);
  const [journal, setJournal] = useState('');
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(false);

  const handleAnalyze = () => {
    if (!mood) return;
    const analysis = analyzeJournal({ mood, stress, energy, journal });
    setResult(analysis);
    setSaved(false);
  };

  const handleSave = () => {
    const entry = {
      date: new Date().toISOString(),
      mood,
      stress,
      energy,
      journal,
      analysis: result,
    };
    saveLog(entry);
    setSaved(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-calm-800 text-primary-700 dark:text-primary-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Sparkles size={16} /> Daily AI Mood Check-In
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          How are you feeling today?
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-300">
          Take a moment to reflect. Your AI companion will analyze your input and offer personalized support.
        </p>
      </div>

      <div className="card p-6 sm:p-8 space-y-8">
        {/* Mood Selection */}
        <div>
          <label className="block font-semibold text-gray-700 dark:text-gray-200 mb-3">Select your current mood</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {MOOD_OPTIONS.map((m) => {
              const meta = getMoodMeta(m);
              const active = mood === m;
              return (
                <button
                  key={m}
                  onClick={() => setMood(m)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 ${
                    active
                      ? 'border-primary-500 bg-primary-50 dark:bg-calm-700 scale-105 shadow-md'
                      : 'border-gray-100 dark:border-calm-600 hover:border-primary-200 hover:bg-gray-50 dark:hover:bg-calm-700'
                  }`}
                >
                  <span className="text-3xl">{meta.emoji}</span>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{m}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Stress Slider */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="font-semibold text-gray-700 dark:text-gray-200">Stress Level</label>
            <span className="font-bold text-primary-600 dark:text-primary-300">{stress}/10</span>
          </div>
          <input
            type="range" min="1" max="10" value={stress}
            onChange={(e) => setStress(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-calm-700 rounded-lg appearance-none cursor-pointer accent-primary-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>Relaxed</span><span>Overwhelmed</span>
          </div>
        </div>

        {/* Energy Slider */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="font-semibold text-gray-700 dark:text-gray-200">Energy Level</label>
            <span className="font-bold text-primary-600 dark:text-primary-300">{energy}/10</span>
          </div>
          <input
            type="range" min="1" max="10" value={energy}
            onChange={(e) => setEnergy(Number(e.target.value))}
            className="w-full h-2 bg-gray-200 dark:bg-calm-700 rounded-lg appearance-none cursor-pointer accent-primary-500"
          />
          <div className="flex justify-between text-xs text-gray-400 mt-1">
            <span>Drained</span><span>Energized</span>
          </div>
        </div>

        {/* Journal */}
        <div>
          <label className="flex items-center gap-2 font-semibold text-gray-700 dark:text-gray-200 mb-2">
            <PenLine size={18} /> Daily Journal Entry
          </label>
          <textarea
            rows={5}
            value={journal}
            onChange={(e) => setJournal(e.target.value)}
            placeholder="Write freely about your day, your studies, worries, or wins... The AI will analyze this to provide personalized insights."
            className="input-field resize-none"
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!mood}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Sparkles size={18} /> Analyze with AI
        </button>
      </div>

      {/* AI Analysis Result */}
      {result && (
        <div className="mt-8 space-y-6 animate-slide-up">
          {result.isCrisis && <EmergencySupport stress={stress} />}

          <div className="card p-6 sm:p-8">
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
              <Sparkles className="text-primary-500" size={22} /> AI Journal Analysis
            </h2>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">Emotional Summary</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{result.emotionalSummary}</p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Sentiment Score</span>
                  <div className="flex-1 bg-gray-100 dark:bg-calm-700 rounded-full h-2.5">
                    <div
                      className="h-2.5 rounded-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all duration-700"
                      style={{ width: `${result.sentimentScore}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-primary-600 dark:text-primary-300">{result.sentimentScore}/100</span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
                  <AlertCircle size={16} className="text-amber-500" /> Stress Indicators
                </h3>
                <ul className="space-y-2">
                  {result.stressIndicators.map((s, i) => (
                    <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex gap-2">
                      <span className="text-amber-500">•</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mt-6">
              <div>
                <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-green-500" /> Positive Insights
                </h3>
                <ul className="space-y-2">
                  {result.positiveInsights.map((s, i) => (
                    <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex gap-2">
                      <span className="text-green-500">•</span> {s}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-2 flex items-center gap-2">
                  <Sparkles size={16} className="text-primary-500" /> Suggested Actions
                </h3>
                <ul className="space-y-2">
                  {result.suggestedActions.map((s, i) => (
                    <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex gap-2">
                      <span className="text-primary-500">•</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button onClick={handleSave} className="btn-primary flex-1 flex items-center justify-center gap-2">
              <CheckCircle2 size={18} /> {saved ? 'Saved!' : 'Save Entry'}
            </button>
            {saved && (
              <button onClick={() => navigate('/dashboard')} className="btn-secondary flex-1 flex items-center justify-center gap-2">
                View Dashboard <ArrowRight size={18} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
