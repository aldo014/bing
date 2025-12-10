import { Award, Crown } from 'lucide-react';

export function Superlative() {
  const shortAdjectives = [
    {
      positive: 'tall',
      superlative: 'tallest',
      meaning: 'paling tinggi',
      sentence: 'John is the tallest student in the class.',
      translation: 'John adalah siswa paling tinggi di kelas.',
    },
    {
      positive: 'fast',
      superlative: 'fastest',
      meaning: 'paling cepat',
      sentence: 'Cheetah is the fastest animal.',
      translation: 'Cheetah adalah hewan paling cepat.',
    },
    {
      positive: 'big',
      superlative: 'biggest',
      meaning: 'paling besar',
      sentence: 'This is the biggest house in the city.',
      translation: 'Ini adalah rumah paling besar di kota.',
    },
  ];

  const longAdjectives = [
    {
      positive: 'beautiful',
      superlative: 'most beautiful',
      meaning: 'paling cantik',
      sentence: 'She is the most beautiful girl in school.',
      translation: 'Dia adalah gadis paling cantik di sekolah.',
    },
    {
      positive: 'expensive',
      superlative: 'most expensive',
      meaning: 'paling mahal',
      sentence: 'Diamond is the most expensive gem.',
      translation: 'Berlian adalah permata paling mahal.',
    },
    {
      positive: 'interesting',
      superlative: 'most interesting',
      meaning: 'paling menarik',
      sentence: 'This is the most interesting book.',
      translation: 'Ini adalah buku paling menarik.',
    },
  ];

  const irregular = [
    {
      positive: 'good',
      superlative: 'best',
      meaning: 'paling baik',
      sentence: 'He is the best player in the team.',
      translation: 'Dia adalah pemain terbaik di tim.',
    },
    {
      positive: 'bad',
      superlative: 'worst',
      meaning: 'paling buruk',
      sentence: 'This is the worst day ever.',
      translation: 'Ini adalah hari terburuk yang pernah ada.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl shadow-md p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-white/20 p-3 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <h2>Superlative Degree</h2>
        </div>
        <p className="text-purple-50">
          Superlative degree digunakan untuk membandingkan tiga hal atau lebih, menunjukkan bahwa 
          satu hal memiliki kualitas paling tinggi atau paling rendah di antara semuanya.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-gray-800 mb-3">Rumus:</h3>
        <div className="space-y-2">
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
            <p className="text-gray-800 mb-1">
              <strong>Adjective pendek (1-2 suku kata):</strong>
            </p>
            <p className="text-gray-700">the + adjective + -est</p>
          </div>
          <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
            <p className="text-gray-800 mb-1">
              <strong>Adjective panjang (3+ suku kata):</strong>
            </p>
            <p className="text-gray-700">the + most + adjective</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-gray-800 mb-4">Adjective Pendek + -est:</h3>
        <div className="space-y-3">
          {shortAdjectives.map((example, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-4 hover:border-purple-500 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-5 h-5 text-yellow-500" />
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg">
                  {example.positive}
                </span>
                <span className="text-gray-400">→</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg">
                  the {example.superlative}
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
        <h3 className="text-gray-800 mb-4">Adjective Panjang + most:</h3>
        <div className="space-y-3">
          {longAdjectives.map((example, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-4 hover:border-purple-500 transition-colors"
            >
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-5 h-5 text-yellow-500" />
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg">
                  {example.positive}
                </span>
                <span className="text-gray-400">→</span>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg">
                  the {example.superlative}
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
              className="border border-gray-200 rounded-xl p-4 bg-pink-50 border-pink-200"
            >
              <div className="flex items-center gap-2 mb-2">
                <Crown className="w-5 h-5 text-yellow-500" />
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg">
                  {example.positive}
                </span>
                <span className="text-gray-400">→</span>
                <span className="px-3 py-1 bg-pink-100 text-pink-700 rounded-lg">
                  the {example.superlative}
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
        <p className="text-gray-700 mb-2">
          <strong>Catatan Penting:</strong>
        </p>
        <ul className="space-y-1 text-gray-700">
          <li>• Selalu gunakan kata 'the' sebelum superlative degree</li>
          <li>• Adjective yang berakhiran konsonan + vokal + konsonan, huruf terakhir digandakan (biggest)</li>
          <li>• Hafalkan bentuk irregular seperti good-best, bad-worst</li>
        </ul>
      </div>
    </div>
  );
}
