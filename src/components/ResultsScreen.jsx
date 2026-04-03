import { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import ArchetypeCard from './ArchetypeCard';

export default function ResultsScreen({ archetypes, onRetake }) {
  const cardsRef = useRef(null);
  const [copying, setCopying] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [shareMsg, setShareMsg] = useState('');

  const handleShare = async () => {
    if (!cardsRef.current) return;
    setSharing(true);
    setShareMsg('');
    try {
      const canvas = await html2canvas(cardsRef.current, {
        backgroundColor: '#0a0e1a',
        scale: 2,
        useCORS: true,
        logging: false,
      });
      canvas.toBlob(blob => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'the-37-results.png';
        a.click();
        URL.revokeObjectURL(url);
        setShareMsg('Image saved!');
      });
    } catch (e) {
      setShareMsg('Could not generate image');
    } finally {
      setSharing(false);
      setTimeout(() => setShareMsg(''), 3000);
    }
  };

  const handleCopyLink = () => {
    setCopying(true);
    // Encode archetypes as URL params
    const data = btoa(JSON.stringify(archetypes.map(a => ({
      name: a.name,
      tags: a.tags,
      compatibility: a.compatibility,
      accent: a.accent,
    }))));
    const url = `${window.location.origin}${window.location.pathname}?r=${data}`;
    navigator.clipboard.writeText(url).then(() => {
      setShareMsg('Link copied!');
    }).catch(() => {
      setShareMsg('Copy failed');
    }).finally(() => {
      setCopying(false);
      setTimeout(() => setShareMsg(''), 3000);
    });
  };

  return (
    <div className="min-h-screen px-4 py-10" style={{ background: '#0a0e1a' }}>
      {/* Ambient */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.12), transparent)', filter: 'blur(80px)', top: '10%', left: '20%' }} />
        <div className="absolute w-80 h-80 rounded-full opacity-8"
          style={{ background: 'radial-gradient(circle, rgba(224,123,155,0.1), transparent)', filter: 'blur(80px)', bottom: '20%', right: '15%' }} />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="text-xs font-semibold tracking-[0.3em] uppercase mb-3"
            style={{ color: '#a78bfa' }}>
            Your Results
          </div>
          <h1 className="text-4xl font-bold mb-3 shimmer-text">
            Your 3 Archetypes
          </h1>
          <p className="text-sm" style={{ color: 'rgba(232,230,240,0.4)' }}>
            Based on your 37 answers, here are the types of people you're built to connect with.
          </p>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="space-y-4 mb-8 p-1">
          {archetypes.map((archetype, i) => (
            <ArchetypeCard
              key={i}
              archetype={archetype}
              index={i}
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <button
            onClick={handleShare}
            disabled={sharing}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
            style={{
              background: 'linear-gradient(135deg, #a78bfa, #e07b9b)',
              color: '#fff',
              boxShadow: '0 4px 20px rgba(167,139,250,0.25)',
            }}>
            <span>{sharing ? '⏳' : '📸'}</span>
            {sharing ? 'Generating…' : 'Save as Image'}
          </button>

          <button
            onClick={handleCopyLink}
            disabled={copying}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl font-semibold text-sm transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(232,230,240,0.8)',
            }}>
            <span>🔗</span>
            Copy Share Link
          </button>
        </div>

        {shareMsg && (
          <div className="text-center text-sm py-2 rounded-lg mb-3"
            style={{
              color: '#a78bfa',
              background: 'rgba(167,139,250,0.1)',
              border: '1px solid rgba(167,139,250,0.2)',
            }}>
            {shareMsg}
          </div>
        )}

        {/* Retake */}
        <div className="text-center pt-4">
          <button
            onClick={onRetake}
            className="text-sm transition-all hover:opacity-80"
            style={{ color: 'rgba(232,230,240,0.35)' }}>
            ↩ Start over
          </button>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-xs" style={{ color: 'rgba(232,230,240,0.2)' }}>
            Powered by Claude AI · The 37 Compatibility Quiz
          </p>
        </div>
      </div>
    </div>
  );
}
