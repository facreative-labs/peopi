type Face = "violet" | "coral" | "mint" | "gold";
const paint = { violet: "#b69bff", coral: "#ff7858", mint: "#8cdab3", gold: "#ffcf42" };
const ink = "#181714";

export function Eyes({ left = false, glasses = false }: { left?: boolean; glasses?: boolean }) {
  return (
    <g stroke={ink} strokeWidth="2.7">
      {[-21, 21].map((x) => (
        <g key={x}>
          <ellipse cx={x} rx="21" ry="30" fill="#fffef9" />
          <ellipse
            className="pupil"
            cx={x + (left ? -7 : 7)}
            cy="3"
            rx="10"
            ry="16.5"
            stroke="none"
            fill={ink}
          />
        </g>
      ))}
      {glasses && (
        <g fill="none" strokeWidth="5">
          <path d="M-5 -3 Q0 -8 5 -3 M-64 -7 l-27 -10 M64 -6 l30 -10" />
          <circle cx="-34" cy="1" r="30" />
          <circle cx="34" cy="1" r="30" />
        </g>
      )}
    </g>
  );
}

export function Mark() {
  return (
    <svg aria-hidden="true" viewBox="-48 -40 96 80" width="46" height="40">
      <g transform="rotate(-12)" stroke={ink} strokeWidth="5" fill="#b69bff">
        <ellipse cx="-21" rx="21" ry="32" />
        <ellipse cx="21" rx="21" ry="32" />
        <g fill={ink}>
          <ellipse cx="-16" cy="2" rx="8" ry="14" />
          <ellipse cx="26" cy="2" rx="8" ry="14" />
        </g>
      </g>
    </svg>
  );
}

function Head({ face }: { face: Face }) {
  return (
    <g fill={paint[face]} stroke={ink} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      {face === "violet" && (
        <>
          <path d="M-118 420V21C-118 -126 112 -138 112 22V420Z" />
          <path d="M-36 -81q-12 -22 -4 -28m18 26q0 -22 13 -25m3 25q8 -16 21 -16" fill="none" />
          <g transform="translate(24 9)">
            <Eyes />
          </g>
          <path d="M7 56q18 18 42 -3" fill="none" />
          <path d="M-49 32l-6 7m17 -5l-6 7m16 -6l-5 7" strokeWidth="2.4" />
        </>
      )}
      {face === "coral" && (
        <>
          <path d="M-99 139 Q-142 130 -123 73 C-177 39 -144 -18 -109 -20 C-139 -75 -65 -113 -40 -77 C-25 -132 54 -112 49 -65 C99 -101 142 -37 105 -4 C162 -4 163 75 110 79 C136 138 77 165 51 142 L-70 193 Z" />
          <g transform="translate(14 0) scale(.85)">
            <Eyes />
          </g>
          <path d="M7 39q19 1 32 -6 C38 59 12 60 7 39Z" fill={ink} />
          <path d="M16 49q6 -7 17 -6q-8 12 -17 6" fill="#ffb5ab" stroke="none" />
          <path d="M-41 22h1m-11 7h1m13 4h1M70 18h1m6 11h1m-15 -1h1" strokeWidth="4" />
        </>
      )}
      {face === "gold" && (
        <>
          <path d="M-127 320L-112 36Q-113 -5 -98 -27L-32 -121C-10 -152 25 -148 45 -112L123 20Q137 43 139 75V320Z" />
          <g transform="translate(-13 14)">
            <Eyes left />
          </g>
          <path d="M-26 57q10 10 23 0" fill="none" />
          <path d="M-44 -29q8 -8 19 -6M-1 -36q10 -4 20 1" strokeWidth="4" fill="none" />
          <ellipse cx="51" cy="41" rx="15" ry="8" fill="#ff9850" stroke="none" />
          <ellipse cx="-73" cy="41" rx="13" ry="8" fill="#ff9850" stroke="none" />
        </>
      )}
      {face === "mint" && (
        <>
          <rect x="-114" y="-89" width="245" height="312" rx="39" />
          <g transform="translate(-13 0)">
            <Eyes left glasses />
          </g>
          <path d="M-37 47q17 18 39 5l8 -7m-5 -3l7 6" fill="none" />
          <path d="M26 -90q12 -23 20 -20m-5 20q16 -13 21 -5" fill="none" />
        </>
      )}
    </g>
  );
}

export function Avatar({ face }: { face: Face }) {
  return (
    <svg className="avatar" viewBox="-100 -94 200 200" aria-hidden="true">
      <g transform={face === "coral" ? "translate(-8 3) scale(1.05)" : "translate(0 1) scale(1.1)"}>
        <Head face={face} />
      </g>
    </svg>
  );
}

function Glove({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}
      fill="#fffef9"
      stroke={ink}
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M-38 0 C-35 -37 26 -41 37 -6 C43 15 28 20 21 9 C20 26 3 27 1 12 C-4 30 -24 22 -21 5 Q-40 20 -38 0Z" />
      <path d="M21 9l-3 -12M1 12l-2 -13M-21 5l3 -10" fill="none" />
    </g>
  );
}

export function Cast() {
  return (
    <>
      <svg className="cast castLeft" viewBox="0 0 400 460" aria-hidden="true">
        <defs>
          <clipPath id="cropLeft">
            <rect width="410" height="460" x="-5" />
          </clipPath>
        </defs>
        <g clipPath="url(#cropLeft)">
          <g transform="translate(74 150) rotate(14)">
            <Head face="violet" />
          </g>
          <g transform="translate(211 345) rotate(-9)">
            <Head face="coral" />
          </g>
          <path
            d="M208 52l16 -24m-2 38 32 -13m-28 33 20 3"
            fill="none"
            stroke={ink}
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>
        <Glove x={128} y={460} />
        <Glove x={284} y={460} flip />
      </svg>
      <svg className="cast castRight" viewBox="0 0 400 460" aria-hidden="true">
        <defs>
          <clipPath id="cropRight">
            <rect width="410" height="460" x="-5" />
          </clipPath>
        </defs>
        <g clipPath="url(#cropRight)">
          <g transform="translate(324 186) rotate(-14)">
            <Head face="gold" />
          </g>
          <g transform="translate(190 340) rotate(10)">
            <Head face="mint" />
          </g>
          <path
            d="M120 144q-4 28 -27 32q23 3 26 33q4 -29 27 -33q-23 -4 -26 -32Z M167 110q-2 16 -15 20q12 1 15 18q3 -17 15 -19q-13 -2 -15 -19Z"
            fill="#fffef9"
            stroke={ink}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </g>
        <Glove x={113} y={460} />
        <Glove x={273} y={460} flip />
      </svg>
    </>
  );
}
