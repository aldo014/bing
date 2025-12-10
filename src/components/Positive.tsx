import { Plus, CheckCircle } from 'lucide-react';

export function Positive() {
  const examples = [
    {
      adjective: 'tall',
      meaning: 'tinggi',
      sentence: 'She is tall.',
      translation: 'Dia tinggi.',
    },
    {
      adjective: 'smart',
      meaning: 'pintar',
      sentence: 'He is smart.',
      translation: 'Dia pintar.',
    },
    {
      adjective: 'beautiful',
      meaning: 'cantik',
      sentence: 'The flower is beautiful.',
      translation: 'Bunga itu cantik.',
    },
    {
      adjective: 'fast',
      meaning: 'cepat',
      sentence: 'The car is fast.',
      translation: 'Mobil itu cepat.',
    },
    {
      adjective: 'expensive',
      meaning: 'mahal',
      sentence: 'This watch is expensive.',
      translation: 'Jam tangan ini mahal.',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-md p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-white/20 p-3 rounded-xl">
            <Plus className="w-6 h-6" />
          </div>
          <h2>Positive Degree</h2>
        </div>
        <p className="text-green-50">
          Positive degree adalah bentuk dasar dari adjective (kata sifat) tanpa ada perbandingan. 
          Digunakan untuk menyatakan sifat atau kualitas suatu benda atau orang.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-gray-800 mb-3">Rumus:</h3>
        <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded">
          <p className="text-gray-800">
            Subject + to be + adjective
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-gray-800 mb-4">Contoh Positive Degree:</h3>
        <div className="space-y-3">
          {examples.map((example, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl p-4 hover:border-green-500 transition-colors"
            >
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg">
                      {example.adjective}
                    </span>
                    <span className="text-gray-600">= {example.meaning}</span>
                  </div>
                  <p className="text-gray-800 mb-1">{example.sentence}</p>
                  <p className="text-gray-500">{example.translation}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
        <p className="text-gray-700">
          <strong>Catatan:</strong> Positive degree tidak menggunakan kata 'more' atau akhiran '-er/-est'. 
          Gunakan adjective dalam bentuk dasarnya.
        </p>
      </div>
    </div>
  );
}
