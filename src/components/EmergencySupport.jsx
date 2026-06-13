import { AlertTriangle, Phone, Wind, Coffee } from 'lucide-react';

export default function EmergencySupport({ stress }) {
  return (
    <div className="card p-6 sm:p-8 border-2 border-red-300 dark:border-red-500/50 bg-red-50 dark:bg-red-900/10 animate-fade-in">
      <div className="flex items-start gap-4">
        <div className="bg-red-100 dark:bg-red-900/30 p-3 rounded-xl">
          <AlertTriangle className="text-red-500" size={28} />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-red-700 dark:text-red-300 mb-2">
            We noticed you might be going through a tough time
          </h2>
          <p className="text-gray-700 dark:text-gray-300 text-sm mb-4">
            Your stress levels appear very high right now. Please pause for a moment — your wellbeing
            matters more than any exam. Here's what you can do right now:
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-4">
            <div className="bg-white dark:bg-calm-800 rounded-xl p-4 text-center">
              <Wind className="mx-auto text-primary-500 mb-2" size={24} />
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">Breathe</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Try 4-7-8 breathing for 2 minutes</p>
            </div>
            <div className="bg-white dark:bg-calm-800 rounded-xl p-4 text-center">
              <Coffee className="mx-auto text-primary-500 mb-2" size={24} />
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">Take a Break</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Step away from study for 15-20 minutes</p>
            </div>
            <div className="bg-white dark:bg-calm-800 rounded-xl p-4 text-center">
              <Phone className="mx-auto text-primary-500 mb-2" size={24} />
              <p className="text-sm font-semibold text-gray-700 dark:text-gray-200">Talk to Someone</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Reach a trusted friend, family or counselor</p>
            </div>
          </div>

          <div className="bg-white dark:bg-calm-800 rounded-xl p-4">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-1">India Mental Health Helplines:</p>
            <p className="text-sm text-gray-600 dark:text-gray-300">📞 iCall: 9152987821 &nbsp;|&nbsp; 📞 Vandrevala Foundation: 1860-2662-345 / 1800-2333-330</p>
            <p className="text-xs text-gray-400 mt-2">If you're in crisis, please reach out to a mental health professional or trusted adult immediately.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
