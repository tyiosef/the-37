import { useState, useEffect } from 'react';
import IntroScreen from './components/IntroScreen';
import QuizScreen from './components/QuizScreen';
import LoadingScreen from './components/LoadingScreen';
import ResultsScreen from './components/ResultsScreen';
import { analyzeCompatibility } from './claudeApi';

const SCREENS = {
  INTRO: 'intro',
  QUIZ: 'quiz',
  LOADING: 'loading',
  RESULTS: 'results',
};

function App() {
  const [screen, setScreen] = useState(SCREENS.INTRO);
  const [archetypes, setArchetypes] = useState(null);
  const [error, setError] = useState(null);

  // Check for shared results in URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const r = params.get('r');
    if (r) {
      try {
        const data = JSON.parse(atob(r));
        // Shared results only have partial data — show a simplified view
        setArchetypes(data);
        setScreen(SCREENS.RESULTS);
      } catch (e) {
        // Invalid URL param, ignore
      }
    }
  }, []);

  const handleStart = () => {
    setScreen(SCREENS.QUIZ);
    setError(null);
  };

  const handleQuizComplete = async (answers, questions) => {
    setScreen(SCREENS.LOADING);
    try {
      const results = await analyzeCompatibility(answers, questions);
      setArchetypes(results);
      setScreen(SCREENS.RESULTS);
    } catch (err) {
      console.error('Analysis failed:', err);
      setError(err.message || 'Something went wrong. Please try again.');
      setScreen(SCREENS.QUIZ);
    }
  };

  const handleRetake = () => {
    setArchetypes(null);
    setError(null);
    window.history.replaceState({}, '', window.location.pathname);
    setScreen(SCREENS.INTRO);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a' }}>
      {error && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-xl text-sm"
          style={{
            background: 'rgba(239,68,68,0.15)',
            border: '1px solid rgba(239,68,68,0.3)',
            color: '#fca5a5',
            maxWidth: '90vw',
          }}>
          ⚠️ {error}
        </div>
      )}

      {screen === SCREENS.INTRO && <IntroScreen onStart={handleStart} />}
      {screen === SCREENS.QUIZ && <QuizScreen onComplete={handleQuizComplete} />}
      {screen === SCREENS.LOADING && <LoadingScreen />}
      {screen === SCREENS.RESULTS && archetypes && (
        <ResultsScreen archetypes={archetypes} onRetake={handleRetake} />
      )}
    </div>
  );
}

export default App;
