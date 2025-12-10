import { useState } from 'react';
import { FileQuestion, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { QuizResult } from './MainApp';

interface QuizProps {
  onComplete: (result: QuizResult) => void;
}

const quizQuestions = [
  {
    question: 'Maria is ___ than her sister.',
    options: ['tall', 'taller', 'tallest', 'the tallest'],
    correct: 'taller',
    explanation: 'Menggunakan comparative degree untuk membandingkan dua orang.',
  },
  {
    question: 'Mount Everest is ___ mountain in the world.',
    options: ['high', 'higher', 'the highest', 'more high'],
    correct: 'the highest',
    explanation: 'Menggunakan superlative degree karena membandingkan dengan semua gunung.',
  },
  {
    question: 'This book is ___.',
    options: ['interesting', 'more interesting', 'the most interesting', 'interestinger'],
    correct: 'interesting',
    explanation: 'Positive degree digunakan tanpa perbandingan.',
  },
  {
    question: 'Gold is ___ than silver.',
    options: ['expensive', 'more expensive', 'most expensive', 'the most expensive'],
    correct: 'more expensive',
    explanation: 'Comparative degree untuk adjective panjang menggunakan "more".',
  },
  {
    question: 'She is ___ student in the class.',
    options: ['good', 'better', 'the best', 'more good'],
    correct: 'the best',
    explanation: 'Superlative degree dari "good" adalah "the best" (irregular).',
  },
  {
    question: 'A cheetah is ___ than a lion.',
    options: ['fast', 'faster', 'fastest', 'the fastest'],
    correct: 'faster',
    explanation: 'Comparative degree untuk adjective pendek menggunakan "-er".',
  },
  {
    question: 'This is ___ day of my life.',
    options: ['bad', 'worse', 'the worst', 'more bad'],
    correct: 'the worst',
    explanation: 'Superlative degree dari "bad" adalah "the worst" (irregular).',
  },
  {
    question: 'My car is ___.',
    options: ['fast', 'faster', 'fastest', 'the fastest'],
    correct: 'fast',
    explanation: 'Positive degree digunakan untuk menyatakan sifat tanpa perbandingan.',
  },
  {
    question: 'This movie is ___ than the last one.',
    options: ['interesting', 'more interesting', 'most interesting', 'the most interesting'],
    correct: 'more interesting',
    explanation: 'Comparative degree untuk adjective panjang menggunakan "more".',
  },
  {
    question: 'He is ___ person I know.',
    options: ['kind', 'kinder', 'kindest', 'the kindest'],
    correct: 'the kindest',
    explanation: 'Superlative degree dengan "the" untuk menunjukkan yang paling baik hati.',
  },
];

export function Quiz({ onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [answers, setAnswers] = useState<Array<{
    question: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
  }>>([]);

  const handleAnswer = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleNext = () => {
    if (!selectedAnswer) return;

    const isCorrect = selectedAnswer === quizQuestions[currentQuestion].correct;
    const newAnswer = {
      question: quizQuestions[currentQuestion].question,
      userAnswer: selectedAnswer,
      correctAnswer: quizQuestions[currentQuestion].correct,
      isCorrect,
    };

    setAnswers([...answers, newAnswer]);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const handleFinish = () => {
    const score = answers.filter(a => a.isCorrect).length;
    const result: QuizResult = {
      id: Date.now().toString(),
      date: new Date().toLocaleString('id-ID'),
      score,
      totalQuestions: quizQuestions.length,
      answers,
    };
    onComplete(result);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers([]);
  };

  if (showResult) {
    const score = answers.filter(a => a.isCorrect).length;
    const percentage = (score / quizQuestions.length) * 100;

    return (
      <div className="space-y-4">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <div className="text-center mb-6">
            <div className={`inline-block p-4 rounded-full mb-4 ${
              percentage >= 70 ? 'bg-green-100' : 'bg-orange-100'
            }`}>
              {percentage >= 70 ? (
                <CheckCircle className="w-16 h-16 text-green-500" />
              ) : (
                <XCircle className="w-16 h-16 text-orange-500" />
              )}
            </div>
            <h2 className="text-gray-800 mb-2">Quiz Selesai!</h2>
            <p className="text-gray-600">Skor Anda:</p>
            <p className="text-gray-800">
              {score} / {quizQuestions.length}
            </p>
            <p className="text-gray-600">({percentage.toFixed(0)}%)</p>
          </div>

          <div className="space-y-3 mb-6">
            {answers.map((answer, index) => (
              <div
                key={index}
                className={`border rounded-xl p-4 ${
                  answer.isCorrect
                    ? 'bg-green-50 border-green-200'
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-start gap-2 mb-2">
                  {answer.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-1" />
                  )}
                  <div className="flex-1">
                    <p className="text-gray-800 mb-2">
                      {index + 1}. {answer.question}
                    </p>
                    <p className="text-gray-600">
                      Jawaban Anda: <strong>{answer.userAnswer}</strong>
                    </p>
                    {!answer.isCorrect && (
                      <p className="text-gray-600">
                        Jawaban Benar: <strong>{answer.correctAnswer}</strong>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={handleRestart}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-200 text-gray-800 py-3 rounded-xl hover:bg-gray-300 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Ulangi Quiz
            </button>
            <button
              onClick={handleFinish}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl hover:shadow-lg transition-all"
            >
              Simpan ke History
            </button>
          </div>
        </div>
      </div>
    );
  }

  const question = quizQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <FileQuestion className="w-6 h-6 text-blue-500" />
            <span className="text-gray-600">
              Pertanyaan {currentQuestion + 1} / {quizQuestions.length}
            </span>
          </div>
        </div>

        <div className="mb-6">
          <div className="bg-gray-200 rounded-full h-2 mb-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <h3 className="text-gray-800 mb-6">{question.question}</h3>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                selectedAnswer === option
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedAnswer === option
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  }`}
                >
                  {selectedAnswer === option && (
                    <div className="w-3 h-3 bg-white rounded-full" />
                  )}
                </div>
                <span className="text-gray-800">{option}</span>
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={!selectedAnswer}
          className={`w-full py-3 rounded-xl transition-all ${
            selectedAnswer
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {currentQuestion < quizQuestions.length - 1 ? 'Lanjut' : 'Selesai'}
        </button>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <p className="text-gray-700">
          <strong>Tips:</strong> Baca pertanyaan dengan teliti dan pilih jawaban yang paling tepat!
        </p>
      </div>
    </div>
  );
}
