import bitty from "../../public/immagini/bitty.png";
import Image from "next/image";

// Un settore per ogni filo. Le curve si incontrano sui raggi della ragnatela.
export function Web() {
  return (
    <svg
      className="web"
      viewBox="0 0 600 480"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
    >
      <g transform="translate(300 240) rotate(9)">
        {Array.from({ length: 12 }, (_, index) => (
          <g key={index} transform={`rotate(${index * 30})`}>
            <path d="M0 0V-325" />
            {[65, 109, 153, 197, 241, 285].map((radius) => (
              <path
                key={radius}
                d={`M0 ${-radius} Q${radius * 0.22} ${-radius * 0.81} ${radius * 0.5} ${-radius * 0.866}`}
              />
            ))}
          </g>
        ))}
      </g>
    </svg>
  );
}

function Book() {
  return (
    <svg viewBox="0 0 120 100" className="sticker book">
      <path
        d="M8 20Q30 11 60 26Q86 11 112 20L114 84Q86 76 60 91Q26 77 6 84Z"
        fill="#4187ed"
        stroke="#3266ba"
        strokeWidth="4"
      />
      <path
        d="M14 11Q40 8 60 23Q81 8 106 11L107 75Q84 71 60 84Q35 71 13 75Z"
        fill="#fffdf8"
        stroke="#5888d6"
        strokeWidth="3"
      />
      <path d="M60 23V83Q70 76 76 76V16Z" fill="#ddeafb" />
      <path
        d="M60 23V83M24 28Q36 27 48 34M24 40Q36 39 48 46M24 52Q36 51 44 55M73 33Q84 27 96 28M73 45Q84 39 96 40M73 57Q84 51 92 52"
        fill="none"
        stroke="#9ebcea"
        strokeWidth="3.5"
      />
      <path d="M80 14L80 41L86 35L92 39V11Z" fill="#ff7b99" />
    </svg>
  );
}
function Pencil() {
  return (
    <svg viewBox="0 0 110 110" className="sticker pencil">
      <g transform="rotate(39 55 55)">
        <path
          d="M40 11Q40 3 48 3H62Q70 3 70 11V25H40Z"
          fill="#fc88aa"
          stroke="#d86590"
          strokeWidth="3"
        />
        <path
          d="M40 22H70V82L55 108L40 82Z"
          fill="#ffe2ac"
          stroke="#c77c36"
          strokeWidth="3"
        />
        <path d="M40 25H70V82L62 77L55 82L48 77L40 82Z" fill="#ffbc36" />
        <path d="M40 26H49V77L40 82Z" fill="#ffe473" />
        <path d="M62 26H70V82L62 77Z" fill="#f1922d" />
        <path
          d="M40 19H70V30H40Z"
          fill="#c2d8fa"
          stroke="#7996c5"
          strokeWidth="3"
        />
        <path d="M48 96H62L55 109Z" fill="#393265" />
      </g>
    </svg>
  );
}
function Globe() {
  return (
    <svg viewBox="0 0 110 120" className="sticker globe">
      <path d="M50 86V105M33 109H69" stroke="#6152ad" strokeWidth="9" />
      <path
        d="M73 7A47 47 0 1 1 26 88M75 5L24 91"
        fill="none"
        stroke="#8164c8"
        strokeWidth="6"
      />
      <circle cx="49" cy="48" r="37" fill="#57b7fd" />
      <path
        d="M14 36Q21 17 42 12L55 14L57 23L45 28L44 36L35 40L28 53L20 50ZM52 50L66 48L78 57L67 66L61 79L50 81L51 69L42 61ZM75 23Q84 31 85 43L76 45L70 36Z"
        fill="#59d795"
      />
      <circle
        cx="49"
        cy="48"
        r="37"
        stroke="#347dc9"
        strokeWidth="3"
        fill="none"
      />
      <path
        d="M25 33Q31 24 41 22"
        fill="none"
        stroke="#fff"
        opacity=".7"
        strokeWidth="5"
      />
    </svg>
  );
}
function Planet() {
  return (
    <svg viewBox="0 0 132 100" className="sticker planet">
      <g transform="rotate(-25 66 50)">
        <ellipse
          cx="66"
          cy="50"
          rx="60"
          ry="12"
          fill="none"
          stroke="#9166de"
          strokeWidth="8"
        />
        <circle
          cx="66"
          cy="50"
          r="38"
          fill="#ff92bf"
          stroke="#df6098"
          strokeWidth="3"
        />
        <path
          d="M37 27Q64 34 95 27M32 38Q62 44 100 38M42 77Q68 82 90 77"
          fill="none"
          stroke="#ffbad6"
          strokeWidth="6"
        />
        <path
          d="M6 50a60 12 0 0 0 120 0"
          fill="none"
          stroke="#9463d9"
          strokeWidth="11"
        />
        <path
          d="M6 49a60 12 0 0 0 120 0"
          fill="none"
          stroke="#c9a6ff"
          strokeWidth="6"
        />
      </g>
    </svg>
  );
}

export function BittyWeb() {
  return (
    <div className="hero-art" aria-hidden="true">
      <Web />
      <div className="bitty-float">
        <Image
          src={bitty}
          alt=""
          width={340}
          height={340}
          preload
        />
      </div>
      <Book />
      <Pencil />
      <Globe />
      <Planet />
      <svg viewBox="0 0 600 480" className="sprinkles">
        <path
          fill="#ffbe30"
          d="M216 50q3 19 18 20q-15 2-18 20q-3-18-18-20q15-1 18-20M444 245q3 21 21 23q-18 2-21 22q-2-20-20-22q18-2 20-23"
        />
        <path
          fill="#fa85a8"
          d="M66 233q2 15 15 17q-13 2-15 17q-2-15-15-17q13-2 15-17M375 67q2 13 13 15q-11 2-13 15q-2-13-13-15q11-2 13-15"
        />
        <path
          fill="#8e72e8"
          d="M261 390q2 14 15 16q-13 2-15 16q-2-14-15-16q13-2 15-16M536 169q2 14 15 16q-13 2-15 16q-2-14-15-16q13-2 15-16"
        />
        <circle cx="163" cy="196" r="6" fill="#46ceaf" />
        <circle cx="417" cy="403" r="5" fill="#ffae35" />
        <circle cx="85" cy="75" r="5" fill="#ac90fd" />
        <circle cx="515" cy="291" r="6" fill="#61c9f8" />
      </svg>
    </div>
  );
}
