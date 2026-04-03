import { useState, useCallback } from 'react';
import { categories, allQuestions, totalQuestions } from '../questions';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';

export default function QuizScreen({ onComplete }) {
  const [answers, setAnswers] = useState({});
  const [currentCatIndex, setCurrentCatIndex] = useState(0);
  const [currentQIndex, setCurrentQIndex] = useState(0);

  const currentCategory = categories[currentCatIndex];
  const currentQuestion = currentCategory.questions[currentQIndex];
  const currentAnswer = answers[currentQuestion.id];

  const answeredCount = Object.keys(answers).length;

  const handleAnswer = useCallback((value) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: value }));
  }, [currentQuestion.id]);

  const goNext = () => {
    if (currentQIndex < currentCategory.questions.length - 1) {
      setCurrentQIndex(i => i + 1);
    } else if (currentCatIndex < categories.length - 1) {
      setCurrentCatIndex(i => i + 1);
      setCurrentQIndex(0);
    } else {
      onComplete(answers, allQuestions);
    }
  };

  const goBack = () => {
    if (currentQIndex > 0) {
      setCurrentQIndex(i => i - 1);
    } else if (currentCatIndex > 0) {
      const prevCat = categories[currentCatIndex - 1];
      setCurrentCatIndex(i => i - 1);
      setCurrentQIndex(prevCat.questions.length - 1);
    }
  };

  const isFirst = currentCatIndex === 0 && currentQIndex === 0;
  const isLast = currentCatIndex === categories.length - 1 &&
    currentQIndex === currentCategory.questions.length - 1;
  const canProceed = currentAnswer !== undefined;

  // For sliders, auto-set to middle if no answer
  const effectiveAnswer = currentAnswer !== undefined
    ? currentAnswer
    : currentQuestion.type === 'slider' ? 5 : undefined;

  const handleNext = () => {
    if (currentQuestion.type === 'slider' && currentAnswer === undefined) {
      handleAnswer(5);
    }
    goNext();
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0a0e1a' }}>
      {/* Ambient bg */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute w-96 h-96 rounded-full opacity-5 transition-all duration-1000"
          style={{
            background: `radial-gradient(circle, ${currentCategory.color}, transparent)`,
            filter: 'blur(80px)',
            top: '20%',
            right: '10%',
          }}
        />
      </div>

      <ProgressBar
        answeredCount={answeredCount}
        total={totalQuestions}
        currentCategoryIndex={currentCatIndex}
      />

      {/* Category header */}
      <div className="flex-1 flex flex-col items-center px-6 pb-8">
        <div className="w-full max-w-2xl">
          {/* Category progress chips */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-1 scrollbar-hide">
            {categories.map((cat, i) => (
              <div
                key={cat.id}
                className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all"
                style={{
                  background: i === currentCatIndex
                    ? `rgba(${hexToRgb(cat.color)}, 0.15)`
                    : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${i === currentCatIndex ? `rgba(${hexToRgb(cat.color)}, 0.4)` : 'rgba(255,255,255,0.06)'}`,
                  color: i === currentCatIndex ? cat.color : 'rgba(232,230,240,0.3)',
                  fontWeight: i === currentCatIndex ? '600' : '400',
                }}>
                <span>{cat.emoji}</span>
                <span className="hidden sm:inline">{cat.name}</span>
              </div>
            ))}
          </div>

          {/* Question card */}
          <div
            className="rounded-2xl p-6 sm:p-8 mb-6"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              backdropFilter: 'blur(20px)',
            }}>
            <QuestionCard
              question={currentQuestion}
              category={currentCategory}
              questionIndex={currentQIndex}
              totalInCategory={currentCategory.questions.length}
              value={effectiveAnswer}
              onChange={handleAnswer}
            />
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3">
            {!isFirst && (
              <button
                onClick={goBack}
                className="px-5 py-3 rounded-xl text-sm font-medium transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: 'rgba(232,230,240,0.6)',
                }}>
                ← Back
              </button>
            )}

            <button
              onClick={handleNext}
              disabled={currentQuestion.type === 'choice' && !canProceed}
              className="flex-1 py-3.5 rounded-xl font-semibold text-sm transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{
                background: canProceed || currentQuestion.type === 'slider'
                  ? 'linear-gradient(135deg, #a78bfa, #e07b9b)'
                  : 'rgba(255,255,255,0.05)',
                border: canProceed || currentQuestion.type === 'slider'
                  ? 'none'
                  : '1px solid rgba(255,255,255,0.08)',
                color: '#fff',
                boxShadow: (canProceed || currentQuestion.type === 'slider')
                  ? '0 4px 20px rgba(167,139,250,0.25)'
                  : 'none',
              }}>
              {isLast ? 'See My Matches →' : 'Next →'}
            </button>
          </div>

          {currentQuestion.type === 'choice' && !canProceed && (
            <p className="text-center text-xs mt-3" style={{ color: 'rgba(232,230,240,0.25)' }}>
              Select an option to continue
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '255,255,255';
  return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}
