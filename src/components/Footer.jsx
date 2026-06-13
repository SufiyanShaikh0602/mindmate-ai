import { Heart, Brain } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 dark:border-calm-700 mt-16 bg-white dark:bg-calm-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-primary-400 to-calm-500 p-2 rounded-xl">
              <Brain className="text-white" size={18} />
            </div>
            <span className="font-bold text-gray-800 dark:text-white">MindMate AI</span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 text-center">
            Built with <Heart size={14} className="text-red-400 fill-red-400" /> for students preparing for NEET, JEE, CAT, UPSC, GATE & CUET
          </p>
        </div>
        <div className="mt-6 text-center text-xs text-gray-400 dark:text-gray-500">
          © {new Date().getFullYear()} MindMate AI. All data is stored locally on your device — your privacy matters.
        </div>
      </div>
    </footer>
  );
}
