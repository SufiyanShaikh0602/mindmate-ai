import { Link } from 'react-router-dom';
import {
  Brain, HeartPulse, BookOpen, TrendingUp, ShieldCheck, Sparkles,
  ArrowRight, Activity, MessageCircleHeart, Wind,
} from 'lucide-react';

const benefits = [
  {
    icon: Brain,
    title: 'AI Journal Analysis',
    desc: 'Get instant emotional insights, stress indicators, and personalized suggestions from your daily journal entries.',
  },
  {
    icon: TrendingUp,
    title: 'Stress Pattern Detection',
    desc: 'Visualize mood, stress, and energy trends over time to understand what affects your wellbeing.',
  },
  {
    icon: HeartPulse,
    title: 'AI Wellness Coach',
    desc: 'Receive personalized coping strategies, breathing exercises, and motivation tailored to how you feel.',
  },
  {
    icon: ShieldCheck,
    title: 'Emergency Support',
    desc: 'When stress runs high, get immediate calming guidance and recommendations to help you reset.',
  },
  {
    icon: BookOpen,
    title: 'Daily Streak & Progress',
    desc: 'Build a consistent self-care habit with streak tracking and weekly wellness scores.',
  },
  {
    icon: Activity,
    title: '100% Private & Local',
    desc: 'All your data stays on your device with secure local storage — no accounts, no servers.',
  },
];

const problems = [
  { stat: '61%', label: 'of competitive exam aspirants report high anxiety levels' },
  { stat: '48%', label: 'experience burnout symptoms during peak preparation months' },
  { stat: '1 in 3', label: 'students feel isolated while preparing alone for long hours' },
];

export default function Landing() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 sm:pt-24 sm:pb-32">
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary-200 dark:bg-primary-900/30 rounded-full blur-3xl opacity-50 animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-calm-200 dark:bg-calm-700/30 rounded-full blur-3xl opacity-50 animate-pulse-slow" />

        <div className="relative grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-primary-50 dark:bg-calm-800 text-primary-700 dark:text-primary-300 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles size={16} />
              AI-Powered Mental Wellness for Students
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
              Your AI companion for <span className="gradient-text">exam stress & wellbeing</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-xl">
              MindMate AI helps NEET, JEE, CAT, UPSC, GATE and CUET aspirants track their mood,
              understand stress patterns, and receive personalized AI-driven support — every single day.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/checkin" className="btn-primary flex items-center gap-2">
                Start Your Check-In <ArrowRight size={18} />
              </Link>
              <Link to="/dashboard" className="btn-secondary flex items-center gap-2">
                View Dashboard
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2"><Wind size={18} className="text-primary-500" /> Breathing exercises</div>
              <div className="flex items-center gap-2"><MessageCircleHeart size={18} className="text-primary-500" /> AI coaching</div>
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="relative bg-gradient-to-br from-primary-400 via-primary-500 to-calm-500 rounded-3xl p-8 shadow-2xl">
              <div className="bg-white dark:bg-calm-800 rounded-2xl p-6 space-y-4 animate-float">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-700 dark:text-gray-200">Today's Wellness Score</span>
                  <span className="text-2xl">😌</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-calm-700 rounded-full h-3">
                  <div className="bg-gradient-to-r from-primary-400 to-primary-600 h-3 rounded-full" style={{ width: '78%' }} />
                </div>
                <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>Stress: Low</span>
                  <span>78/100</span>
                </div>
                <div className="border-t border-gray-100 dark:border-calm-700 pt-4">
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    "Great job! Your mood trend is improving compared to last week. Keep up your evening mindfulness routine. 🌱"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="bg-calm-50 dark:bg-calm-800/40 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="section-title">The Pressure is Real</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">
              Preparing for competitive exams isn't just about syllabus and revision —
              it's a mental marathon. Many students silently struggle with stress, anxiety,
              loneliness, and self-doubt without anyone noticing.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            {problems.map((p, i) => (
              <div key={i} className="card p-6 text-center animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-4xl font-extrabold text-primary-500 mb-2">{p.stat}</div>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{p.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="section-title">How MindMate AI Helps You</h2>
            <p className="mt-4 text-gray-600 dark:text-gray-300">
              A calm, supportive companion built specifically for the unique pressures of exam preparation.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b, i) => (
              <div key={i} className="card p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 animate-slide-up" style={{ animationDelay: `${i * 0.08}s` }}>
                <div className="bg-primary-50 dark:bg-calm-700 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                  <b.icon className="text-primary-500" size={24} />
                </div>
                <h3 className="font-semibold text-lg text-gray-800 dark:text-white mb-2">{b.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-primary-500 to-calm-600 rounded-3xl p-10 sm:p-16 text-center shadow-xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
              Start your wellness journey today
            </h2>
            <p className="text-primary-50 max-w-xl mx-auto mb-8">
              Just 2 minutes a day can help you build self-awareness, manage stress better,
              and stay focused on your goals — without burning out.
            </p>
            <Link to="/checkin" className="inline-flex items-center gap-2 bg-white text-primary-600 font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
              Take Your First Check-In <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
