import { useState } from 'react';
import { History, Calendar, Award, ChevronDown, ChevronUp, CheckCircle, XCircle } from 'lucide-react';
import { QuizResult } from './MainApp';

interface QuizHistoryProps {
  results: QuizResult[];
}

export function QuizHistory({ results }: QuizHistoryProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (results.length === 0) {
    return (
      <div className="space-y-4">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gray-100 p-3 rounded-xl">
              <History className="w-6 h-6 text-gray-600" />
            </div>
            <h2 className="text-gray-800">History Quiz</h2>
          </div>
          <div className="text-center py-12">
            <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <History className="w-10 h-10 text-gray-400" />
            </div>
            <p className="text-gray-600 mb-2">Belum ada quiz yang diselesaikan</p>
            <p className="text-gray-500">Kerjakan quiz untuk melihat history-mu!</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl shadow-md p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-white/20 p-3 rounded-xl">
            <History className="w-6 h-6" />
          </div>
          <h2>History Quiz</h2>
        </div>
        <p className="text-indigo-50">
          Lihat hasil quiz yang telah kamu kerjakan dan review jawaban-jawabanmu.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-800">Total Quiz Dikerjakan:</h3>
          <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg">
            {results.length} Quiz
          </span>
        </div>

        <div className="space-y-3">
          {results.map((result) => {
            const percentage = (result.score / result.totalQuestions) * 100;
            const isExpanded = expandedId === result.id;

            return (
              <div
                key={result.id}
                className="border border-gray-200 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => toggleExpand(result.id)}
                  className="w-full p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 text-left">
                      <div className={`p-2 rounded-lg ${
                        percentage >= 70 ? 'bg-green-100' : 'bg-orange-100'
                      }`}>
                        <Award className={`w-5 h-5 ${
                          percentage >= 70 ? 'text-green-600' : 'text-orange-600'
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-gray-600">{result.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800">
                            Skor: {result.score}/{result.totalQuestions}
                          </span>
                          <span className={`px-2 py-1 rounded-lg ${
                            percentage >= 70
                              ? 'bg-green-100 text-green-700'
                              : 'bg-orange-100 text-orange-700'
                          }`}>
                            {percentage.toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="border-t border-gray-200 bg-gray-50 p-4">
                    <h4 className="text-gray-800 mb-3">Detail Jawaban:</h4>
                    <div className="space-y-3">
                      {result.answers.map((answer, index) => (
                        <div
                          key={index}
                          className={`border rounded-lg p-3 bg-white ${
                            answer.isCorrect
                              ? 'border-green-200'
                              : 'border-red-200'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            {answer.isCorrect ? (
                              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                            ) : (
                              <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                            )}
                            <div className="flex-1">
                              <p className="text-gray-800 mb-2">
                                {index + 1}. {answer.question}
                              </p>
                              <div className="space-y-1">
                                <p className={`${
                                  answer.isCorrect ? 'text-green-700' : 'text-red-700'
                                }`}>
                                  Jawaban Anda: <strong>{answer.userAnswer}</strong>
                                </p>
                                {!answer.isCorrect && (
                                  <p className="text-green-700">
                                    Jawaban Benar: <strong>{answer.correctAnswer}</strong>
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <p className="text-gray-700">
          <strong>Tips:</strong> Review jawaban yang salah untuk meningkatkan pemahaman degree comparison!
        </p>
      </div>
    </div>
  );
}
