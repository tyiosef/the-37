export default function IntroScreen({ onStart }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      {/* Background orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #a78bfa, transparent)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #e07b9b, transparent)', filter: 'blur(60px)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #f59e6b, transparent)', filter: 'blur(80px)' }} />
      </div>

      <div className="relative z-10 max-w-lg w-full text-center">
        {/* Logo mark */}
        <div className="mb-8 inline-flex items-center justify-center w-16 h-16 rounded-2xl"
          style={{ background: 'linear-gradient(135deg, rgba(167,139,250,0.2), rgba(224,123,155,0.2))', border: '1px solid rgba(167,139,250,0.2)' }}>
          <span className="text-2xl">♾</span>
        </div>

        <div className="mb-3">
          <span className="text-xs font-semibold tracking-[0.3em] uppercase"
            style={{ color: '#a78bfa' }}>
            Romantic Intelligence
          </span>
        </div>

        <h1 className="text-6xl font-bold mb-2 leading-none tracking-tight shimmer-text">
          The 37
        </h1>

        <p className="text-lg mb-3" style={{ color: 'rgba(232,230,240,0.5)' }}>
          37 questions. 3 perfect archetypes.
        </p>

        <p className="text-base leading-relaxed mb-10" style={{ color: 'rgba(232,230,240,0.4)' }}>
          Answer honestly. We'll use AI to reveal the three types of people you're genuinely compatible with — and where to actually find them.
        </p>

        {/* Stats */}
        <div className="flex items-center justify-center gap-8 mb-10">
          {[
            { value: '37', label: 'Questions' },
            { value: '6', label: 'Categories' },
            { value: '3', label: 'Archetypes' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold" style={{ color: '#a78bfa' }}>{stat.value}</div>
              <div className="text-xs mt-0.5" style={{ color: 'rgba(232,230,240,0.4)' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        <button
          onClick={onStart}
          className="w-full py-4 px-8 rounded-2xl font-semibold text-base transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #a78bfa, #e07b9b)',
            color: '#fff',
            boxShadow: '0 8px 32px rgba(167,139,250,0.3)',
          }}>
          Begin →
        </button>

        <p className="mt-4 text-xs" style={{ color: 'rgba(232,230,240,0.25)' }}>
          Takes about 5–8 minutes · Powered by Claude AI
        </p>
      </div>
    </div>
  );
}
