import { BookOpen, TrendingUp, TrendingDown, Trophy } from 'lucide-react';

export function Explanation() {
  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-blue-100 p-3 rounded-xl">
            <BookOpen className="w-6 h-6 text-blue-600" />
          </div>
          <h2 className="text-gray-800">Apa itu Degree of Comparison?</h2>
        </div>
        <p className="text-gray-600 leading-relaxed">
          Degree of Comparison adalah tingkat perbandingan dalam bahasa Inggris yang digunakan 
          untuk membandingkan satu hal dengan hal lainnya. Ada tiga jenis degree of comparison 
          yang perlu kamu pelajari.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-md p-6">
        <h3 className="text-gray-800 mb-4">Tiga Jenis Degree:</h3>
        
        <div className="space-y-4">
          <div className="flex gap-4 p-4 bg-green-50 rounded-xl border border-green-200">
            <div className="flex-shrink-0">
              <div className="bg-green-500 p-2 rounded-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">1. Positive Degree</h4>
              <p className="text-gray-600">
                Bentuk dasar adjective tanpa perbandingan.
              </p>
              <p className="text-gray-500 mt-2">
                Contoh: tall, beautiful, smart
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-orange-50 rounded-xl border border-orange-200">
            <div className="flex-shrink-0">
              <div className="bg-orange-500 p-2 rounded-lg">
                <TrendingDown className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">2. Comparative Degree</h4>
              <p className="text-gray-600">
                Membandingkan dua hal (lebih... dari).
              </p>
              <p className="text-gray-500 mt-2">
                Contoh: taller, more beautiful, smarter
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-4 bg-purple-50 rounded-xl border border-purple-200">
            <div className="flex-shrink-0">
              <div className="bg-purple-500 p-2 rounded-lg">
                <Trophy className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <h4 className="text-gray-800 mb-1">3. Superlative Degree</h4>
              <p className="text-gray-600">
                Membandingkan tiga hal atau lebih (paling...).
              </p>
              <p className="text-gray-500 mt-2">
                Contoh: tallest, most beautiful, smartest
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-md p-6 text-white">
        <h3 className="mb-3">Tips Belajar:</h3>
        <ul className="space-y-2">
          <li className="flex gap-2">
            <span>•</span>
            <span>Pelajari setiap degree satu per satu</span>
          </li>
          <li className="flex gap-2">
            <span>•</span>
            <span>Perhatikan aturan penambahan -er/-est atau more/most</span>
          </li>
          <li className="flex gap-2">
            <span>•</span>
            <span>Latihan dengan quiz untuk menguji pemahamanmu</span>
          </li>
          <li className="flex gap-2">
            <span>•</span>
            <span>Cek history untuk melihat progres belajarmu</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
