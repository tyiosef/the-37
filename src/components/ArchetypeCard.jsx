function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return '255,255,255';
  return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}

export default function ArchetypeCard({ archetype, index, style }) {
  const rgb = hexToRgb(archetype.accent);

  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: `rgba(${rgb}, 0.05)`,
        border: `1px solid rgba(${rgb}, 0.2)`,
        boxShadow: `0 0 0 1px rgba(${rgb}, 0.08), 0 8px 32px rgba(0,0,0,0.4)`,
        ...style,
      }}>
      {/* Card header */}
      <div
        className="px-6 pt-6 pb-4"
        style={{
          background: `linear-gradient(135deg, rgba(${rgb}, 0.12), rgba(${rgb}, 0.04))`,
          borderBottom: `1px solid rgba(${rgb}, 0.1)`,
        }}>
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="text-xs font-semibold tracking-[0.2em] uppercase mb-1"
              style={{ color: `rgba(${rgb}, 1)` }}>
              Match #{index + 1}
            </div>
            <h3 className="text-xl font-bold" style={{ color: '#e8e6f0' }}>
              {archetype.name}
            </h3>
          </div>
          <div
            className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl font-bold text-lg"
            style={{
              background: `rgba(${rgb}, 0.15)`,
              border: `1px solid rgba(${rgb}, 0.25)`,
              color: archetype.accent,
            }}>
            {archetype.compatibility}%
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {archetype.tags.map((tag, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-lg text-xs font-medium"
              style={{
                background: `rgba(${rgb}, 0.12)`,
                border: `1px solid rgba(${rgb}, 0.2)`,
                color: archetype.accent,
              }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Card body */}
      <div className="px-6 py-5 space-y-5">
        {/* Explanation */}
        <p className="text-sm leading-relaxed" style={{ color: 'rgba(232,230,240,0.75)' }}>
          {archetype.explanation}
        </p>

        {/* Where to meet */}
        <div>
          <div className="text-xs font-semibold tracking-[0.15em] uppercase mb-2.5"
            style={{ color: `rgba(${rgb}, 0.8)` }}>
            Where to find them
          </div>
          <div className="space-y-2">
            {archetype.where.map((place, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <span
                  className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                  style={{
                    background: `rgba(${rgb}, 0.15)`,
                    color: archetype.accent,
                  }}>
                  {i + 1}
                </span>
                <span className="text-sm" style={{ color: 'rgba(232,230,240,0.6)' }}>
                  {place}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
