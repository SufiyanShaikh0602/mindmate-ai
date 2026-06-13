import { useEffect, useState } from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { getLogs, getStreak, clearLogs } from '../utils/storage';
import { getMoodMeta, analyzeWeeklyPatterns } from '../utils/aiEngine';
import {
  Flame, TrendingUp, HeartPulse, Smile, BookOpen, Trash2, Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [logs, setLogs] = useState([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    setLogs(getLogs());
    setStreak(getStreak());
  }, []);

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear all wellness data? This cannot be undone.')) {
      clearLogs();
      setLogs([]);
      setStreak(0);
    }
  };

  const weekly = analyzeWeeklyPatterns(logs);

  const chartData = logs.map((l, i) => ({
    name: `#${i + 1}`,
    date: new Date(l.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
    mood: getMoodMeta(l.mood).score,
    stress: l.stress,
    energy: l.energy,
    wellness: Math.round(Math.max(0, Math.min(100, getMoodMeta(l.mood).score * 6 + l.energy * 4 - l.stress * 4))),
  }));

  const latest = logs[logs.length - 1];

  const moodScore = latest ? getMoodMeta(latest.mood).score * 10 : 0;
  const stressScore = latest ? latest.stress * 10 : 0;

  if (logs.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center animate-fade-in">
        <div className="inline-flex bg-primary-50 dark:bg-calm-800 p-6 rounded-full mb-6">
          <Sparkles className="text-primary-500" size={40} />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">No data yet</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Complete your first AI Mood Check-In to start building your wellness dashboard.
        </p>
        <Link to="/checkin" className="btn-primary inline-flex">Start Check-In</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">Your Wellness Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">Track your emotional patterns and progress over time</p>
        </div>
        <button onClick={handleClear} className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600 font-medium">
          <Trash2 size={16} /> Clear Data
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Smile} label="Mood Score" value={`${moodScore}/100`} color="text-green-500" bg="bg-green-50 dark:bg-green-900/20" />
        <StatCard icon={HeartPulse} label="Stress Score" value={`${stressScore}/100`} color="text-amber-500" bg="bg-amber-50 dark:bg-amber-900/20" />
        <StatCard icon={TrendingUp} label="Wellness Score" value={`${weekly.wellnessScore}/100`} color="text-primary-500" bg="bg-primary-50 dark:bg-primary-900/20" />
        <StatCard icon={Flame} label="Daily Streak" value={`${streak} day${streak !== 1 ? 's' : ''}`} color="text-orange-500" bg="bg-orange-50 dark:bg-orange-900/20" />
      </div>

      {/* AI Insight Banner */}
      <div className="card p-6 mb-8 bg-gradient-to-br from-primary-500 to-calm-500 border-none">
        <div className="flex items-start gap-4">
          <div className="bg-white/20 p-3 rounded-xl">
            <Sparkles className="text-white" size={24} />
          </div>
          <div>
            <h3 className="font-bold text-white mb-1">AI Wellness Insight</h3>
            <p className="text-primary-50 text-sm leading-relaxed">{weekly.insight}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="card p-6">
          <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Mood & Stress Trends</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="mood" stroke="#2a9d8f" strokeWidth={2} name="Mood" />
              <Line type="monotone" dataKey="stress" stroke="#f59e0b" strokeWidth={2} name="Stress" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6">
          <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Energy Levels</h3>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 10]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="energy" stroke="#5b78b8" fill="#cfd9ef" name="Energy" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-6 lg:col-span-2">
          <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4">Weekly Wellness Score</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="wellness" fill="#45bba8" radius={[6, 6, 0, 0]} name="Wellness Score" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Journal History */}
      <div className="card p-6">
        <h3 className="font-semibold text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
          <BookOpen size={18} /> Journal History
        </h3>
        <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
          {[...logs].reverse().map((log, i) => (
            <div key={i} className="border border-gray-100 dark:border-calm-700 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{getMoodMeta(log.mood).emoji}</span>
                  <div>
                    <p className="font-semibold text-gray-700 dark:text-gray-200 text-sm">{log.mood}</p>
                    <p className="text-xs text-gray-400">{new Date(log.date).toLocaleString('en-IN')}</p>
                  </div>
                </div>
                <div className="flex gap-3 text-xs text-gray-500 dark:text-gray-400">
                  <span>Stress: {log.stress}/10</span>
                  <span>Energy: {log.energy}/10</span>
                </div>
              </div>
              {log.journal && (
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{log.journal}</p>
              )}
              {log.analysis && (
                <p className="text-xs text-primary-600 dark:text-primary-300 bg-primary-50 dark:bg-calm-700 rounded-lg p-2">
                  💡 {log.analysis.emotionalSummary}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, bg }) {
  return (
    <div className="card p-5 flex items-center gap-4">
      <div className={`${bg} p-3 rounded-xl`}>
        <Icon className={color} size={22} />
      </div>
      <div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{label}</p>
        <p className="text-xl font-bold text-gray-800 dark:text-white">{value}</p>
      </div>
    </div>
  );
}
