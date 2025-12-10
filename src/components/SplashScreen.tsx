import { useEffect, useState } from 'react';
import { GraduationCap, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Mulai fade out setelah 2.5 detik
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2500);

    // Panggil onComplete setelah 3 detik
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        {/* Logo Animation */}
        <div className="relative mb-8 animate-bounce">
          <div className="absolute inset-0 bg-white/20 rounded-3xl blur-2xl animate-pulse" />
          <div className="relative bg-white p-8 rounded-3xl shadow-2xl">
            <GraduationCap className="w-24 h-24 text-blue-600" />
          </div>
          <div className="absolute -top-2 -right-2">
            <Sparkles className="w-8 h-8 text-yellow-300 animate-spin" />
          </div>
        </div>

        {/* App Name */}
        <h1 className="text-white mb-3 animate-fade-in">
          Degree
        </h1>
        <p className="text-white/90 mb-8 animate-fade-in-delay">
          Master Degree Comparison
        </p>

        {/* Loading Dots */}
        <div className="flex gap-2 justify-center">
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s both;
        }
      `}</style>
    </div>
  );
}
