/** Logo B: the F whose middle arm ends in the head and dot of the Arabic ف. */
export function LogoMark({ size = 30, light = false }: { size?: number; light?: boolean }) {
  const bg = light ? "#fff" : "#172554";
  const fg = light ? "#172554" : "#fff";
  const ac = light ? "#2563EB" : "#38BDF8";
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill={bg} />
      <path d="M19 46V18h26M19 33h12" fill="none" stroke={fg} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="logo-ring" cx="39" cy="33" r="6" fill="none" stroke={ac} strokeWidth="5" />
      <circle className="logo-dot" cx="45" cy="46" r="3.6" fill={ac} />
    </svg>
  );
}
