import { useEffect, useState } from 'react';

const steps = [
  'Analyzing your answers…',
  'Mapping your personality matrix…',
  'Identifying compatibility patterns…',
  'Crafting your archetypes…',
  'Almost there…',
];

export default function LoadingScreen() {
  const [stepIndex, setStepIndex] = useState(0);
  const [dots, setDots] = useState('');

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setStepIndex(i => Math.min(i + 1, steps.length - 1));
    }, 1800);
    return () => clearInterval(stepInterval);
  }, []);

  useEffect(() => {
    const dotInterval = setInterval(() => {
      setDots(d => d.length >= 3 ? '' : d + '.');
    }, 400);
    return () => clearInterval(dotInterval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      {/* Animated orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute rounded-full"
          style={{
            width: '500px',
            height: '500px',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: 'radial-gradient(circle, rgba(167,139,250,0.08), rgba(224,123,155,0.05), transparent)',
            filter: 'blur(40px)',
            animation: 'pulse 3s ease-in-out infinite',
          }}
        />
      </div>

      <div className="relative z-10 text-center max-w-sm">
        {/* Rotating symbol */}
        <div className="relative mx-auto mb-10 w-24 h-24">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: '1px solid rgba(167,139,250,0.2)',
              animation: 'spin 8s linear infinite',
            }}
          />
          <div
            className="absolute inset-2 rounded-full"
            style={{
              border: '1px solid rgba(224,123,155,0.2)',
              animation: 'spin 6s linear infinite reverse',
            }}
          />
          <div
            className="absolute inset-4 rounded-full"
            style={{
              border: '1px solid rgba(245,158,107,0.2)',
              animation: 'spin 4s linear infinite',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-3xl">
            ✨
          </div>
        </div>

        <h2 className="text-xl font-semibold mb-3" style={{ color: '#e8e6f0' }}>
          Finding your matches
        </h2>

        <p className="text-sm min-h-[20px] transition-all duration-500" style={{ color: 'rgba(232,230,240,0.45)' }}>
          {steps[stepIndex]}{dots}
        </p>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-1.5 mt-8">
          {steps.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-500"
              style={{
                width: i === stepIndex ? '20px' : '6px',
                height: '6px',
                background: i <= stepIndex
                  ? 'linear-gradient(90deg, #a78bfa, #e07b9b)'
                  : 'rgba(255,255,255,0.1)',
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.1); }
        }
      `}</style>
    </div>
  );
}
