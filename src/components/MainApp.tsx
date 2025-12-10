import { useState } from 'react';
import { BookOpen, Plus, Minus, Award, FileQuestion, History, LogOut } from 'lucide-react';
import { Explanation } from './Explanation';
import { Positive } from './Positive';
import { Negative } from './Negative';
import { Superlative } from './Superlative';
import { Quiz } from './Quiz';
import { QuizHistory } from './QuizHistory';

interface MainAppProps {
  userName: string;
  onLogout: () => void;
}

export interface QuizResult {
  id: string;
  date: string;
  score: number;
  totalQuestions: number;
  answers: Array<{
    question: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }>;
}

export function MainApp({ userName, onLogout }: MainAppProps) {
  const [activeTab, setActiveTab] = useState('explanation');
  const [quizHistory, setQuizHistory] = useState<QuizResult[]>([]);

  const addQuizResult = (result: QuizResult) => {
    setQuizHistory([result, ...quizHistory]);
    setActiveTab('history');
  };

  const tabs = [
    { id: 'explanation', label: 'Penjelasan', icon: BookOpen },
    { id: 'positive', label: 'Positive', icon: Plus },
    { id: 'negative', label: 'Comparative', icon: Minus },
    { id: 'superlative', label: 'Superlative', icon: Award },
    { id: 'quiz', label: 'Quiz', icon: FileQuestion },
    { id: 'history', label: 'History', icon: History },
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-b-3xl shadow-lg">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div>
            <h1 className="mb-1">Degree</h1>
            <p className="text-blue-100">Halo, {userName}!</p>
          </div>
          <button
            onClick={onLogout}
            className="p-2 hover:bg-white/20 rounded-xl transition-colors"
            aria-label="Logout"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 py-6">
        {activeTab === 'explanation' && <Explanation />}
        {activeTab === 'positive' && <Positive />}
        {activeTab === 'negative' && <Negative />}
        {activeTab === 'superlative' && <Superlative />}
        {activeTab === 'quiz' && <Quiz onComplete={addQuizResult} />}
        {activeTab === 'history' && <QuizHistory results={quizHistory} />}
      </div>

      {/* Bottom Tab Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-md mx-auto grid grid-cols-6 gap-1 p-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-colors ${
                  isActive
                    ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span className="text-xs">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
