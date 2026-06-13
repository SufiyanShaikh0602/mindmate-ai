import { useEffect, useState } from 'react';
import { getLogs } from '../utils/storage';
import { getCoachRecommendations, getMoodMeta } from '../utils/aiEngine';
import {
  HeartHandshake, Wind, Brain, Smile, Sparkles, CheckCircle, Play, Pause,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Coach() {
  const [latest, setLatest] = useState(null);
  const [breathingStep, setBreathingStep] = useState(0);
  const [breathingActive, setBreathingActive] = useState(false);

  useEffect(() => {
    const logs = getLogs();
    if (logs.length > 0) setLatest(logs[logs.length - 1]);
  }, []);

  const data = latest || { mood: 'Calm', stress: 5, energy: 5 };
  const rec = getCoachRecommendations(data);

  useEffect(() => {
    if (!breathingActive) return;
    const durations = [4, 7, 8];
    const timer = setInterval(() => {
      setBreathingStep((prev) => (prev + 1) % 3);
    }, durations[breathingStep] * 1000);
    return () => clearInterval(timer);
  }, [breathingActive, breathingStep]);

  const breathingLabels = ['Breathe In...', 'Hold...', 'Breathe Out...'];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-calm-800 text-primary-700 dark:text-primary-300 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Brain size={16} /> AI Wellness Coach
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white">
          Personalized support, just for you
        </h1>
        {!latest && (
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Tip: <Link to="/checkin" className="text-primary-500 underline">Complete a mood check-in</Link> for more personalized recommendations.
          </p>
        )}
        {latest && (
          <p className="mt-3 text-gray-600 dark:text-gray-300">
            Based on your last check-in: <span className="font-semibold">{getMoodMeta(latest.mood).emoji} {latest.mood}</span>, Stress {latest.stress}/10, Energy {latest.energy}/10
          </p>
        )}
      </div>

      {/* Motivation */}
      <div className="grid sm:grid-cols-2 gap-4 mb-8">
        {rec.motivation.map((m, i) => (
          <div key={i} className="card p-6 bg-gradient-to-br from-primary-500 to-calm-500 border-none animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
            <Sparkles className="text-white mb-2" size={20} />
            <p className="text-white text-sm leading-relaxed font-medium">{m}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Coping Strategies */}
        <div className="card p-6">
          <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
            <HeartHandshake className="text-primary-500" size={20} /> Coping Strategies
          </h3>
          <ul className="space-y-3">
            {rec.copingStrategies.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-600 dark:text-gray-300">
                <CheckCircle className="text-primary-500 shrink-0 mt-0.5" size={16} /> {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Study-Life Balance */}
        <div className="card p-6">
          <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
            <Smile className="text-primary-500" size={20} /> Study-Life Balance Tips
          </h3>
          <ul className="space-y-3">
            {rec.balanceTips.map((s, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-600 dark:text-gray-300">
                <CheckCircle className="text-primary-500 shrink-0 mt-0.5" size={16} /> {s}
              </li>
            ))}
          </ul>
        </div>

        {/* Breathing Exercise */}
        <div className="card p-6">
          <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
            <Wind className="text-primary-500" size={20} /> {rec.breathingExercise.name}
          </h3>

          <div className="flex flex-col items-center justify-center py-6">
            <div
              className={`w-32 h-32 rounded-full bg-gradient-to-br from-primary-300 to-primary-500 flex items-center justify-center text-white font-semibold transition-transform duration-[4000ms] ${
                breathingActive ? (breathingStep === 0 ? 'scale-125' : breathingStep === 1 ? 'scale-125' : 'scale-90') : 'scale-100'
              }`}
            >
              {breathingActive ? breathingLabels[breathingStep] : 'Ready?'}
            </div>
            <button
              onClick={() => { setBreathingActive(!breathingActive); setBreathingStep(0); }}
              className="btn-primary mt-6 flex items-center gap-2"
            >
              {breathingActive ? <Pause size={16} /> : <Play size={16} />}
              {breathingActive ? 'Stop' : 'Start Breathing Exercise'}
            </button>
          </div>

          <ol className="space-y-2 mt-2">
            {rec.breathingExercise.steps.map((s, i) => (
              <li key={i} className="text-sm text-gray-600 dark:text-gray-300 flex gap-2">
                <span className="font-semibold text-primary-500">{i + 1}.</span> {s}
              </li>
            ))}
          </ol>
        </div>

        {/* Mindfulness Activities */}
        <div className="card p-6">
          <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
            <Brain className="text-primary-500" size={20} /> Mindfulness Activities
          </h3>
          <ul className="space-y-3">
            {rec.mindfulnessActivities.map((a, i) => (
              <li key={i} className="text-sm text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-calm-700 rounded-lg p-3">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
