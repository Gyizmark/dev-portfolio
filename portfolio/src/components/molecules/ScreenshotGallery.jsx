import { useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'

export default function ScreenshotGallery({ screenshots }) {
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  if (!screenshots?.length) return null

  const prev = () => setActive((i) => (i - 1 + screenshots.length) % screenshots.length)
  const next = () => setActive((i) => (i + 1) % screenshots.length)

  const current = screenshots[active]

  return (
    <div className="space-y-4">
      {/* Main display */}
      <div className="relative group">
        <div
          className={`relative rounded-lg border ${current.accent} overflow-hidden aspect-video ${current.placeholder} flex items-center justify-center`}
        >
          {/* Simulated screenshot content */}
          <ScreenshotPlaceholder index={active} label={current.label} />

          {/* Expand button */}
          <button
            onClick={() => setLightbox(true)}
            className="absolute top-3 right-3 p-1.5 bg-terminal-bg/70 border border-terminal-border rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terminal-muted hover:text-terminal-green"
          >
            <Maximize2 size={13} />
          </button>

          {/* Nav arrows */}
          {screenshots.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 bg-terminal-bg/70 border border-terminal-border rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terminal-muted hover:text-terminal-green"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 bg-terminal-bg/70 border border-terminal-border rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-terminal-muted hover:text-terminal-green"
              >
                <ChevronRight size={16} />
              </button>
            </>
          )}

          {/* Index pill */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {screenshots.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1 rounded-full transition-all duration-200 ${
                  i === active
                    ? 'w-6 bg-terminal-green'
                    : 'w-1.5 bg-terminal-border hover:bg-terminal-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Caption */}
        <div className="mt-2 flex items-start gap-2">
          <span className="font-mono text-xs text-terminal-green shrink-0">
            [{String(active + 1).padStart(2, '0')}/{screenshots.length}]
          </span>
          <span className="font-mono text-xs text-terminal-muted">{current.description}</span>
        </div>
      </div>

      {/* Thumbnail strip */}
      {screenshots.length > 1 && (
        <div className="flex gap-2">
          {screenshots.map((shot, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`flex-1 aspect-video rounded border overflow-hidden transition-all duration-200 ${shot.placeholder} ${
                i === active
                  ? `${shot.accent} shadow-green-glow`
                  : 'border-terminal-border opacity-50 hover:opacity-80'
              }`}
            >
              <div className="w-full h-full flex items-center justify-center">
                <span className="font-mono text-[0.55rem] text-terminal-muted text-center px-1 leading-tight">
                  {shot.label}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-terminal-bg/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(false)}
        >
          <div
            className={`relative w-full max-w-4xl aspect-video rounded-lg border ${current.accent} ${current.placeholder} overflow-hidden`}
            onClick={(e) => e.stopPropagation()}
          >
            <ScreenshotPlaceholder index={active} label={current.label} large />
            <button
              onClick={() => setLightbox(false)}
              className="absolute top-4 right-4 p-2 bg-terminal-bg/80 border border-terminal-border rounded text-terminal-muted hover:text-terminal-green transition-colors duration-200 font-mono text-xs"
            >
              ESC
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

/* Decorative placeholder that mimics a real screenshot */
function ScreenshotPlaceholder({ index, label, large }) {
  const patterns = [
    // Dashboard-style
    <div key="dash" className="w-full h-full p-4 flex flex-col gap-3">
      <div className="flex gap-2 mb-1">
        {['bg-terminal-green/20', 'bg-terminal-cyan/20', 'bg-terminal-amber/20'].map((c, i) => (
          <div key={i} className={`h-10 flex-1 rounded ${c} border border-white/5`} />
        ))}
      </div>
      <div className="flex gap-2 flex-1">
        <div className="w-1/3 flex flex-col gap-1.5">
          {[60, 85, 45, 70, 55].map((w, i) => (
            <div key={i} className="h-2 bg-terminal-border rounded" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="flex-1 bg-terminal-border/20 rounded border border-terminal-border/30 relative overflow-hidden">
          {/* Simulated chart lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" preserveAspectRatio="none">
            <polyline points="0,50 15,40 30,45 45,20 60,30 75,15 90,25 100,10" fill="none" stroke="rgba(0,255,157,0.4)" strokeWidth="1.5" />
            <polyline points="0,55 15,50 30,52 45,40 60,45 75,35 90,40 100,30" fill="none" stroke="rgba(0,212,255,0.3)" strokeWidth="1" />
          </svg>
        </div>
      </div>
    </div>,
    // Code editor style
    <div key="code" className="w-full h-full p-4 font-mono text-[0.55rem] leading-relaxed overflow-hidden">
      {[
        { color: 'text-terminal-cyan', text: 'import { StreamProcessor } from "./core"' },
        { color: 'text-terminal-muted', text: '' },
        { color: 'text-terminal-amber', text: 'const processor = new StreamProcessor({' },
        { color: 'text-terminal-text', text: '  batchSize: 1000,' },
        { color: 'text-terminal-text', text: '  flushInterval: 100,' },
        { color: 'text-terminal-green', text: '  onFlush: async (batch) => {' },
        { color: 'text-terminal-muted', text: '    await db.insert(batch)' },
        { color: 'text-terminal-green', text: '  }' },
        { color: 'text-terminal-amber', text: '})' },
        { color: 'text-terminal-muted', text: '' },
        { color: 'text-terminal-cyan', text: 'await processor.start()' },
      ].map((line, i) => (
        <div key={i} className={`${line.color} whitespace-pre`}>
          <span className="text-terminal-border mr-3 select-none">{String(i + 1).padStart(2, ' ')}</span>
          {line.text}
        </div>
      ))}
    </div>,
    // Topology/graph style
    <div key="topology" className="w-full h-full relative overflow-hidden">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 120">
        {/* Edges */}
        {[
          [100, 60, 40, 30], [100, 60, 160, 30], [100, 60, 40, 90],
          [100, 60, 160, 90], [40, 30, 40, 90], [160, 30, 160, 90],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(0,255,157,0.15)" strokeWidth="1" strokeDasharray="3 3" />
        ))}
        {/* Nodes */}
        {[
          [100, 60, 'rgba(0,255,157,0.8)', 'LEADER'],
          [40, 30, 'rgba(0,212,255,0.6)', 'NODE-1'],
          [160, 30, 'rgba(0,212,255,0.6)', 'NODE-2'],
          [40, 90, 'rgba(0,212,255,0.6)', 'NODE-3'],
          [160, 90, 'rgba(0,212,255,0.6)', 'NODE-4'],
        ].map(([cx, cy, fill, label], i) => (
          <g key={i}>
            <circle cx={cx} cy={cy} r={i === 0 ? 10 : 7} fill={fill} fillOpacity="0.15" stroke={fill} strokeWidth="1" />
            <text x={cx} y={cy + (i === 0 ? 20 : 16)} textAnchor="middle" fill={fill} fontSize="5" fontFamily="monospace">{label}</text>
          </g>
        ))}
      </svg>
    </div>,
  ]

  return patterns[index % patterns.length]
}
