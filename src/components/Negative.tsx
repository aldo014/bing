import { Minus, ArrowRightLeft } from 'lucide-react';

export function Negative() {
  const shortAdjectives = [
    {
      positive: 'tall',
      comparative: 'taller',
      meaning: 'lebih tinggi',
      sentence: 'John is taller than Mike.',
      translation: 'John lebih tinggi dari Mike.',
    },
    {
      positive: 'fast',
      comparative: 'faster',
      meaning: 'lebih cepat',
      sentence: 'A car is faster than a bike.',
      translation: 'Mobil lebih cepat dari sepeda.',
    },
    {
      positive: 'big',
      comparative: 'bigger',
      meaning: 'lebih besar',
      sentence: 'An elephant is bigger than a cat.',
      translation: 'Gajah lebih besar dari kucing.',
    },
  ];

  const longAdjectives = [
    {
      positive: 'beautiful',
      comparative: 'more beautiful',
      meaning: 'lebih cantik',
      sentence: 'Rose is more beautiful than daisy.',
      translation: 'Mawar lebih cantik dari aster.',
    },
    {
      positive: 'expensive',
      comparative: 'more expensive',
      meaning: 'lebih mahal',
      sentence: 'Gold is more expensive than silver.',
      translation: 'Emas lebih mahal dari perak.',
    },
  ];

  const irregular = [
    {
      positive: 'good',
      comparative: 'better',
      meaning: 'lebih baik',
      sentence: 'This book is better than that one.',
      translation: 'Buku ini lebih baik dari yang itu.',
    },
    {
      positive: 'bad',
      comparative: 'worse',
      meaning: 'lebih buruk',
      sentence: 'Today is worse than yesterday.',
      translation: 'Hari ini lebih buruk dari kemarin.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-md p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-white/20 p-3 rounded-xl">
            <Minus className="w-6 h-6" />
          </div>
          <h2>Comparative Degree</h2>
        </div>
        <p className="text-orange-50">
          Comparative degree digunakan untuk membandingkan dua hal, menunjukkan bahwa satu hal 
          memiliki kualitas lebih banyak atau lebih sedikit dari yang lain.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-gray-800 mb-3">Rumus:</h3>
        <div className="space-y-2">
          <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
            <p className="text-gray-800 mb-1">
              <strong>Adjective pendek (1-2 suku kata):</strong>
            </p>
            <p className="text-gray-700">adjective + -er + than</p>
          </div>
          <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
            <p className="text-gray-800 mb-1">
              <strong>Adjective panjang (3+ suku kata):</strong>
            </p>
            <p className="text-gray-700">more + adjective + than</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-gray-800 mb-4">Adjective Pendek + -er:</h3>
        <div className="space-y-3">
          {shortAdjectives.map((example, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-4 hover:border-orange-500 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg">
                  {example.positive}
                </span>
                <ArrowRightLeft className="w-4 h-4 text-orange-500" />
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg">
                  {example.comparative}
                </span>
                <span className="text-gray-600">= {example.meaning}</span>
              </div>
              <p className="text-gray-800 mb-1">{example.sentence}</p>
              <p className="text-gray-500">{example.translation}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-gray-800 mb-4">Adjective Panjang + more:</h3>
        <div className="space-y-3">
          {longAdjectives.map((example, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-4 hover:border-orange-500 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg">
                  {example.positive}
                </span>
                <ArrowRightLeft className="w-4 h-4 text-orange-500" />
                <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-lg">
                  {example.comparative}
                </span>
              </div>
              <p className="text-gray-600 mb-2">= {example.meaning}</p>
              <p className="text-gray-800 mb-1">{example.sentence}</p>
              <p className="text-gray-500">{example.translation}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-gray-800 mb-4">Adjective Tidak Beraturan:</h3>
        <div className="space-y-3">
          {irregular.map((example, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-4 bg-red-50 border-red-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg">
                  {example.positive}
                </span>
                <ArrowRightLeft className="w-4 h-4 text-red-500" />
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-lg">
                  {example.comparative}
                </span>
              </div>
              <p className="text-gray-600 mb-2">= {example.meaning}</p>
              <p className="text-gray-800 mb-1">{example.sentence}</p>
              <p className="text-gray-500">{example.translation}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <p className="text-gray-700">
          <strong>Catatan:</strong> Adjective yang berakhiran konsonan + vokal + konsonan 
          (seperti 'big'), huruf terakhir digandakan (bigger).
        </p>
      </div>
    </div>
  );
}
