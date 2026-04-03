import { categories } from '../questions';

export default function ProgressBar({ answeredCount, total, currentCategoryIndex }) {
  const pct = Math.round((answeredCount / total) * 100);

  return (
    <div className="w-full px-6 pt-6 pb-4">
      <div className="max-w-2xl mx-auto">
        {/* Category dots */}
        <div className="flex items-center justify-between mb-3">
          {categories.map((cat, i) => (
            <div key={cat.id} className="flex flex-col items-center gap-1">
              <div
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  background: i <= currentCategoryIndex ? cat.color : 'rgba(255,255,255,0.1)',
                  boxShadow: i === currentCategoryIndex ? `0 0 8px ${cat.color}` : 'none',
                  transform: i === currentCategoryIndex ? 'scale(1.5)' : 'scale(1)',
                }}
              />
            </div>
          ))}
        </div>

        {/* Progress bar */}
        <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div
            className="h-full rounded-full transition-all duration-500 ease-out progress-gradient"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-xs" style={{ color: 'rgba(232,230,240,0.35)' }}>
            {answeredCount} / {total} answered
          </span>
          <span className="text-xs font-medium" style={{ color: 'rgba(232,230,240,0.35)' }}>
            {pct}%
          </span>
        </div>
      </div>
    </div>
  );
}
