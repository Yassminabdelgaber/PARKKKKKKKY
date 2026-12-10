/**
 * عربية SVG من فوق (مقدمتها ناحية اليمين).
 * body / bodyDark: لون الهيكل (تدرّج). تقدري تغيّريهم لأي لون.
 */
export default function Car({ id, body = "#ffffff", bodyDark = "#d6d0d3", glass = "#1d2733", className = "" }) {
  const gid = `car-${id}`;
  return (
    <svg viewBox="0 0 120 60" className={`car-svg ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={body} />
          <stop offset="1" stopColor={bodyDark} />
        </linearGradient>
      </defs>

      {/* العجلات */}
      <g fill="#0e0709">
        <rect x="16" y="1" width="22" height="9" rx="3.5" />
        <rect x="82" y="1" width="22" height="9" rx="3.5" />
        <rect x="16" y="50" width="22" height="9" rx="3.5" />
        <rect x="82" y="50" width="22" height="9" rx="3.5" />
      </g>

      {/* الهيكل */}
      <rect x="3" y="6" width="114" height="48" rx="19" fill={`url(#${gid})`} />
      <path d="M88 10c16 2 27 10 27 20s-11 18-27 20z" fill="rgba(255,255,255,.1)" />

      {/* الإزاز */}
      <path d="M39 12 80 15c8 8 8 22 0 30l-41 3c-6-11-6-25 0-36Z" fill={glass} />
      {/* السقف */}
      <rect x="46" y="17" width="27" height="26" rx="8" fill={`url(#${gid})`} />
      <path d="M48 20h23" stroke="rgba(255,255,255,.35)" strokeWidth="1.5" strokeLinecap="round" />

      {/* المصابيح */}
      <rect x="109" y="12" width="6" height="11" rx="3" fill="#fff6c4" />
      <rect x="109" y="37" width="6" height="11" rx="3" fill="#fff6c4" />
      <rect x="5" y="12" width="4" height="11" rx="2" fill="#ff5a6e" />
      <rect x="5" y="37" width="4" height="11" rx="2" fill="#ff5a6e" />
    </svg>
  );
}
