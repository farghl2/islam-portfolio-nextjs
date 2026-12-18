import type { Dict } from "@/i18n/dictionary";

const PATH = "M120 70 H360 Q380 70 380 90 V165 Q380 185 400 185";

export function Flow({ t }: { t: Dict["flow"] }) {
  const { L, S } = t;
  return (
    <svg className="flow" viewBox="0 0 520 270" role="img" aria-label={t.aria}>
      <path className="e" d="M120 70 H190 M330 70 H360 Q380 70 380 90 V140 M380 140 V165 Q380 185 400 185 M380 140 V215 Q380 235 360 235 H335" />
      <path className="el" pathLength={1} d={PATH} />
      <g className="n"><rect x="12" y="45" width="108" height="50" rx="8" /><text x="66" y="67" textAnchor="middle">{L[0]}</text><text className="s" x="66" y="83" textAnchor="middle">{S[0]}</text></g>
      <g className="n k"><rect x="190" y="45" width="140" height="50" rx="8" /><text x="260" y="67" textAnchor="middle">{L[1]}</text><text className="s" x="260" y="83" textAnchor="middle">{S[1]}</text></g>
      <g className="n"><text x="392" y="132" className="s" style={{ fontSize: 11 }}>{L[2]}</text></g>
      <g className="n k"><rect x="400" y="160" width="110" height="50" rx="8" /><text x="455" y="182" textAnchor="middle">{L[3]}</text><text className="s" x="455" y="198" textAnchor="middle">{S[3]}</text></g>
      <g className="n w"><rect x="225" y="210" width="110" height="50" rx="8" /><text x="280" y="232" textAnchor="middle">{L[4]}</text><text className="s" x="280" y="248" textAnchor="middle">{S[4]}</text></g>
      <circle className="pk" r="5" style={{ offsetPath: `path('${PATH}')` }} />
    </svg>
  );
}
