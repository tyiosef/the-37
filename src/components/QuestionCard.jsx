import { useState, useEffect } from 'react';

function SliderQuestion({ question, value, onChange }) {
  const displayValue = value ?? 5;

  return (
    <div className="space-y-6">
      <div className="flex justify-between text-xs mb-1" style={{ color: 'rgba(232,230,240,0.45)' }}>
        <span>{question.minLabel}</span>
        <span>{question.maxLabel}</span>
      </div>

      <div className="relative px-2">
        <input
          type="range"
          min={question.min}
          max={question.max}
          value={displayValue}
          onChange={e => onChange(Number(e.target.value))}
          className="w-full"
        />
        {/* Track fill overlay */}
        <div className="absolute left-2 right-2 top-1/2 -translate-y-1/2 h-1 pointer-events-none rounded-full overflow-hidden">
          <div
            className="h-full rounded-full progress-gradient"
            style={{ width: `${(displayValue / question.max) * 100}%` }}
          />
        </div>
      </div>

      <div className="text-center">
        <span
          className="inline-flex items-center justify-center w-12 h-12 rounded-full text-xl font-bold"
          style={{
            background: 'rgba(167,139,250,0.15)',
            border: '1px solid rgba(167,139,250,0.3)',
            color: '#a78bfa',
          }}>
          {displayValue}
        </span>
        <p className="text-xs mt-1" style={{ color: 'rgba(232,230,240,0.35)' }}>out of 10</p>
      </div>
    </div>
  );
}

function ChoiceQuestion({ question, value, onChange }) {
  return (
    <div className="space-y-2">
      {question.options.map((option, i) => {
        const selected = value === option;
        return (
          <button
            key={i}
            onClick={() => onChange(option)}
            className="w-full text-left px-4 py-3.5 rounded-xl text-sm transition-all duration-200"
            style={{
              background: selected
                ? 'rgba(167,139,250,0.12)'
                : 'rgba(255,255,255,0.03)',
              border: selected
                ? '1px solid rgba(167,139,250,0.5)'
                : '1px solid rgba(255,255,255,0.07)',
              color: selected ? '#e8e6f0' : 'rgba(232,230,240,0.65)',
              boxShadow: selected ? '0 0 20px rgba(167,139,250,0.08)' : 'none',
            }}>
            <span className="flex items-center gap-3">
              <span
                className="flex-shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition-all"
                style={{
                  borderColor: selected ? '#a78bfa' : 'rgba(255,255,255,0.2)',
                  background: selected ? 'rgba(167,139,250,0.2)' : 'transparent',
                }}>
                {selected && (
                  <span className="w-2 h-2 rounded-full" style={{ background: '#a78bfa' }} />
                )}
              </span>
              {option}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function QuestionCard({ question, category, questionIndex, totalInCategory, value, onChange }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(false);
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, [question.id]);

  return (
    <div
      className="transition-all duration-300"
      style={{
        opacity: mounted ? 1 : 0,
        transform: mounted ? 'translateY(0)' : 'translateY(12px)',
      }}>
      {/* Category label */}
      <div className="flex items-center gap-2 mb-4">
        <span className="text-sm">{category.emoji}</span>
        <span className="text-xs font-medium tracking-wide uppercase"
          style={{ color: category.color }}>
          {category.name}
        </span>
        <span className="text-xs ml-auto" style={{ color: 'rgba(232,230,240,0.25)' }}>
          {questionIndex + 1} / {totalInCategory}
        </span>
      </div>

      {/* Question */}
      <h2 className="text-xl font-semibold mb-6 leading-snug" style={{ color: '#e8e6f0' }}>
        {question.text}
      </h2>

      {/* Answer input */}
      {question.type === 'slider' ? (
        <SliderQuestion question={question} value={value} onChange={onChange} />
      ) : (
        <ChoiceQuestion question={question} value={value} onChange={onChange} />
      )}
    </div>
  );
}
