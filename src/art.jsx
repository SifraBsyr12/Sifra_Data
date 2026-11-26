const Chrome = ({ title, children }) => (
  <svg viewBox="0 0 400 230" role="img" aria-label={title} className="shot-svg">
    <defs>
      <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4f46e5" /><stop offset="1" stopColor="#14b8a6" /></linearGradient>
    </defs>
    <rect width="400" height="230" fill="#0d1538" />
    <rect width="400" height="30" fill="#162152" />
    <circle cx="16" cy="15" r="4.5" fill="#f87171" /><circle cx="31" cy="15" r="4.5" fill="#fbbf24" /><circle cx="46" cy="15" r="4.5" fill="#34d399" />
    <rect x="70" y="8" width="250" height="14" rx="7" fill="#0d1538" />
    {children}
  </svg>
)
const Tick = ({ x, y, c = '#34d399' }) => (
  <g transform={`translate(${x} ${y})`}><circle r="7" fill={c} opacity=".22" /><path d="M-3.5 0 l2.5 2.8 l4.5-5.6" stroke={c} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
)
const widths = [70, 54, 82, 60, 76]

export default function Shot({ kind }) {
  if (kind === 'leads') return (
    <Chrome title="Lead list spreadsheet">
      <rect x="20" y="42" width="360" height="24" rx="6" fill="#26357d" />
      {['Company', 'Role', 'Email', 'Status'].map((t, i) => <text key={t} x={32 + i * 90} y="58" fill="#c9d1f5" fontSize="10" fontWeight="700" fontFamily="sans-serif">{t}</text>)}
      {widths.map((w, i) => (
        <g key={i} transform={`translate(20 ${72 + i * 29})`}>
          <rect width="360" height="25" rx="5" fill={i % 2 ? '#131d52' : '#18246a'} />
          <rect x="12" y="9" width={w} height="7" rx="3.5" fill="#c9d1f5" opacity=".7" />
          <rect x="102" y="9" width={widths[(i + 2) % 5] - 20} height="7" rx="3.5" fill="#8d97c9" opacity=".6" />
          <rect x="192" y="9" width={widths[(i + 1) % 5] + 10} height="7" rx="3.5" fill="#5eead4" opacity=".55" />
          <Tick x={310} y={12.5} />
        </g>
      ))}
    </Chrome>
  )
  if (kind === 'clean') return (
    <Chrome title="Before and after data cleaning">
      <rect x="20" y="42" width="170" height="170" rx="10" fill="#2a1730" /><rect x="210" y="42" width="170" height="170" rx="10" fill="#0f2a36" />
      <text x="34" y="62" fill="#f87171" fontSize="11" fontWeight="700" fontFamily="sans-serif">Before</text>
      <text x="224" y="62" fill="#34d399" fontSize="11" fontWeight="700" fontFamily="sans-serif">After</text>
      {[0, 1, 2, 3, 4].map(i => (
        <g key={i}>
          <rect x={32 + (i % 2) * 6} y={74 + i * 26} width={[96, 60, 96, 110, 70][i]} height="9" rx="4.5" fill={i === 1 || i === 2 ? '#f87171' : '#c9d1f5'} opacity=".6" />
          <rect x={224} y={74 + i * 26} width={[100, 100, 100, 100, 100][i]} height="9" rx="4.5" fill="#c9d1f5" opacity=".7" />
          <rect x={330} y={74 + i * 26} width="36" height="9" rx="4.5" fill="#5eead4" opacity=".6" />
        </g>
      ))}
      <circle cx="200" cy="127" r="14" fill="url(#g1)" /><path d="M194 127 h12 m-5 -5 l5 5 l-5 5" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Chrome>
  )
  if (kind === 'pdf') return (
    <Chrome title="PDF invoice converted to a spreadsheet">
      <rect x="28" y="44" width="110" height="160" rx="8" fill="#e8ecfb" />
      <rect x="40" y="58" width="50" height="8" rx="4" fill="#4f46e5" />
      {[0, 1, 2, 3, 4, 5, 6].map(i => <rect key={i} x="40" y={80 + i * 16} width={i % 3 === 0 ? 86 : 62} height="6" rx="3" fill="#9aa5cf" />)}
      <circle cx="176" cy="124" r="16" fill="url(#g1)" /><path d="M169 124 h14 m-6 -6 l6 6 l-6 6" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="212" y="52" width="168" height="144" rx="8" fill="#131d52" />
      <rect x="212" y="52" width="168" height="22" rx="8" fill="#26357d" />
      {[0, 1, 2, 3].map(i => (
        <g key={i} transform={`translate(222 ${84 + i * 27})`}>
          <rect width="44" height="8" rx="4" fill="#c9d1f5" opacity=".7" /><rect x="54" width="50" height="8" rx="4" fill="#8d97c9" opacity=".6" /><rect x="114" width="34" height="8" rx="4" fill="#5eead4" opacity=".7" />
        </g>
      ))}
    </Chrome>
  )
  if (kind === 'linkedin') return (
    <Chrome title="Scored prospect cards">
      {[['HOT', '#fb923c'], ['WARM', '#fbbf24'], ['COLD', '#60a5fa']].map(([t, c], i) => (
        <g key={t} transform={`translate(${22 + i * 122} 48)`}>
          <rect width="110" height="150" rx="12" fill="#18246a" />
          <circle cx="55" cy="40" r="20" fill={['#4f46e5', '#14b8a6', '#a5b4fc'][i]} opacity=".85" />
          <rect x="22" y="76" width="66" height="8" rx="4" fill="#c9d1f5" opacity=".8" /><rect x="32" y="92" width="46" height="6" rx="3" fill="#8d97c9" opacity=".6" />
          <rect x="29" y="112" width="52" height="20" rx="10" fill={c} opacity=".22" />
          <text x="55" y="126" textAnchor="middle" fill={c} fontSize="10" fontWeight="700" fontFamily="sans-serif">{t}</text>
        </g>
      ))}
      <rect x="22" y="208" width="356" height="6" rx="3" fill="#1a2760" /><rect x="22" y="208" width="230" height="6" rx="3" fill="url(#g1)" />
    </Chrome>
  )
  if (kind === 'flow') return (
    <Chrome title="n8n workflow from form to sheet">
      {['Form', 'Webhook', 'Filter', 'Sheet'].map((t, i) => (
        <g key={t}>
          <rect x={20 + i * 94} y="92" width="76" height="46" rx="12" fill={i === 1 || i === 2 ? 'url(#g1)' : '#1f2d6b'} />
          <text x={58 + i * 94} y="120" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="700" fontFamily="sans-serif">{t}</text>
          {i < 3 && <path d={`M${96 + i * 94} 115 h18 m-5 -5 l5 5 l-5 5`} stroke="#5eead4" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      ))}
      <circle cx="34" cy="176" r="5" fill="#34d399" /><text x="46" y="180" fill="#c9d1f5" fontSize="11" fontFamily="sans-serif">Workflow active · spam filtered</text>
    </Chrome>
  )
  return (
    <Chrome title="Supplier research comparison">
      <rect x="24" y="42" width="352" height="26" rx="13" fill="#1a2760" />
      <circle cx="44" cy="55" r="5" stroke="#8d97c9" strokeWidth="2" fill="none" /><path d="M48 59 l5 5" stroke="#8d97c9" strokeWidth="2" strokeLinecap="round" />
      <rect x="62" y="51" width="130" height="8" rx="4" fill="#8d97c9" opacity=".6" />
      {[0, 1, 2, 3].map(i => (
        <g key={i} transform={`translate(24 ${80 + i * 34})`}>
          <rect width="352" height="28" rx="8" fill="#18246a" />
          <circle cx="20" cy="14" r="10" fill="url(#g1)" /><text x="20" y="18" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700" fontFamily="sans-serif">{i + 1}</text>
          <rect x="40" y="10" width={[130, 110, 120, 96][i]} height="8" rx="4" fill="#c9d1f5" opacity=".75" />
          <rect x="290" y="6" width="50" height="16" rx="8" fill="#5eead4" opacity=".2" /><rect x="300" y="11" width="30" height="6" rx="3" fill="#5eead4" opacity=".8" />
        </g>
      ))}
    </Chrome>
  )
}
