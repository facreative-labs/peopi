export function Tote() {
  return (
    <svg
      viewBox="0 0 220 230"
      role="img"
      aria-label="A cobalt canvas tote with a smiling daisy print"
    >
      <path d="M75 91Q69 13 113 13Q154 13 150 91" fill="none" stroke="#283b9c" strokeWidth="13" />
      <path d="M58 93Q53 16 99 16Q138 16 134 94" fill="none" stroke="#415bea" strokeWidth="13" />
      <path d="M42 67L176 65L191 203L163 219L43 212Z" fill="#263896" />
      <path d="M28 73L163 73L170 217L29 212L37 181Z" fill="#3c57ec" />
      <path d="M30 84L164 84M37 200L167 205" stroke="#8fa9ff" strokeDasharray="2 2" />
      <g transform="translate(98 144) rotate(12)">
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse
            key={i}
            cy="-28"
            rx="11"
            ry="21"
            fill="#fffdf3"
            transform={`rotate(${i * 36})`}
          />
        ))}
        <circle r="23" fill="#ffd343" />
        <path
          d="M-6 -9v7M6 -9v7M-10 6q9 13 20 0"
          fill="none"
          stroke="#181714"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}
