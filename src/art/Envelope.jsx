export default function Envelope() {
  return (
    <svg
      viewBox="0 0 460 424"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="post"
    >
      <defs>
        <linearGradient id="post-in" x2=".3" y2="1">
          <stop stopColor="#101b35" />
          <stop offset=".65" stopColor="#243965" />
          <stop offset="1" stopColor="#0d1629" />
        </linearGradient>
        <linearGradient id="post-left" x1=".1" y1="0" x2=".75" y2=".96">
          <stop stopColor="#639fff" />
          <stop offset=".08" stopColor="#3d7aee" />
          <stop offset=".76" stopColor="#153d9e" />
          <stop offset="1" stopColor="#122968" />
        </linearGradient>
        <linearGradient id="post-right" x1=".94" y1=".05" x2=".16" y2=".86">
          <stop stopColor="#477deb" />
          <stop offset=".49" stopColor="#1d54ca" />
          <stop offset="1" stopColor="#0b246b" />
        </linearGradient>
        <linearGradient id="post-front" x1=".18" x2=".6" y2="1">
          <stop stopColor="#80afff" />
          <stop offset=".17" stopColor="#558dfd" />
          <stop offset=".54" stopColor="#326ce9" />
          <stop offset="1" stopColor="#1947b1" />
        </linearGradient>
        <linearGradient id="post-paper" x1="0" x2=".66" y2="1">
          <stop stopColor="#fffef8" />
          <stop offset=".5" stopColor="#eceae0" />
          <stop offset="1" stopColor="#aaaebd" />
        </linearGradient>
        <linearGradient id="post-rim" x1=".23" y1="0" x2=".7" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".16" stopColor="#a7b3c8" />
          <stop offset=".35" stopColor="#46506b" />
          <stop offset=".55" stopColor="#e3ebfe" />
          <stop offset=".78" stopColor="#6b7382" />
          <stop offset="1" stopColor="#202c41" />
        </linearGradient>
        <linearGradient id="post-seal" x1="0" x2=".85" y2="1">
          <stop stopColor="#4a5164" />
          <stop offset=".55" stopColor="#262833" />
          <stop offset="1" stopColor="#0b0d15" />
        </linearGradient>
        <pattern id="post-dots" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".49" fill="#eef4ff" />
        </pattern>
        <pattern
          id="post-stripes"
          width="26"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="skewX(-30)"
        >
          <rect width="12" height="8" fill="#27499c" />
        </pattern>
        <radialGradient id="post-shadow">
          <stop stopColor="#000" stopOpacity=".62" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="232" cy="385" rx="171" ry="22" fill="url(#post-shadow)" />
      <g fill="none" stroke="#6d91d8" strokeWidth="1.25" opacity=".68" strokeLinecap="round">
        <path
          className="route-line"
          d="M17 284C124 360 47 48 128 123S-32 151 87 95S469 56 423 199Q414 229 395 244"
          strokeDasharray="4 7"
        />
        <circle cx="16" cy="283" r="4" fill="#639fff" />
        <path d="M12 283H20M418 308h12m-6-6v12M48 76h12m-6-6v12M357 27h10m-5-5v10" />
      </g>
      <g className="floatmail">
        <g transform="rotate(-8 233 227)">
          <path
            d="M73 160L218 52Q231 42 244 52L389 160V337Q389 349 377 349H85Q73 349 73 337Z"
            fill="#0e286a"
            stroke="#182b59"
            strokeWidth="2"
          />
          <path
            d="M73 157L218 48Q231 38 244 48L389 157V336Q389 345 377 345H85Q73 345 73 336Z"
            fill="url(#post-in)"
            stroke="#719dfa"
            strokeWidth="1.7"
          />
          <path
            d="M84 164L220 61Q231 52 242 61L378 164"
            fill="none"
            stroke="#354f8c"
            strokeWidth="1"
          />
          <g className="letter-move">
            <g transform="rotate(3 231 190)">
              <rect x="97" y="89" width="268" height="211" rx="7" fill="#121d36" opacity=".65" />
              <rect
                x="97"
                y="85"
                width="268"
                height="211"
                rx="7"
                fill="url(#post-paper)"
                stroke="#fffef6"
              />
              <path d="M112 96H351" stroke="url(#post-stripes)" strokeWidth="4" />
              <g transform="translate(303 112) rotate(6 23 27)">
                <rect
                  width="44"
                  height="53"
                  fill="#244694"
                  stroke="#f4f1e9"
                  strokeWidth="4"
                  strokeDasharray="2 3"
                />
                <rect
                  x="4"
                  y="4"
                  width="36"
                  height="45"
                  stroke="#dbe9ff"
                  strokeWidth=".7"
                  fill="none"
                />
                <path d="M11 21L34 12 26 37 20 27Z" fill="#e4edff" />
                <path d="M20 27L34 12 22 29 19 34Z" fill="#87b6ff" />
                <path stroke="#dbe9ff" d="M11 42H33" />
              </g>
              <g
                stroke="#292f40"
                opacity=".6"
                fill="none"
                transform="translate(287 152) rotate(-9)"
              >
                <circle r="22" />
                <circle r="17.5" strokeWidth=".7" />
                <path d="M-12 0H12M-10 4H8M-7 -4H10M19 -5Q27 -11 36 -6T56 -5M20 0Q27 -6 36 -1T56 0M19 5Q27 -1 36 4T56 5" />
              </g>
              <text
                x="117"
                y="151"
                fill="#25396c"
                fontFamily="Georgia,serif"
                fontSize="32"
                fontStyle="italic"
                letterSpacing="-1.3"
              >
                Hi Rafsun,
              </text>
              <g stroke="#72798a" strokeWidth="2.3" opacity=".47" strokeLinecap="round">
                <path d="M119 181H216 M225 181H280 M119 195H319 M119 209H174 M185 209H296 M119 223H247" />
              </g>
            </g>
          </g>
          <path
            d="M74 159L238 272 79 341Q73 338 73 334Z"
            fill="url(#post-left)"
            stroke="#7fa9ff"
            strokeWidth="1.1"
          />
          <path
            d="M389 158L225 272 384 341Q389 338 389 334Z"
            fill="url(#post-right)"
            stroke="#619afa"
            strokeWidth="1.1"
          />
          <path
            d="M75 334L213 231Q231 217 249 231L387 334V336L76 339Z"
            fill="#102f7c"
            opacity=".65"
          />
          <path
            d="M74 336L212 236Q231 222 250 236L388 336Q388 345 377 345H85Q74 345 74 336Z"
            fill="url(#post-front)"
            stroke="#6597ef"
          />
          <path
            d="M76 335L213 236Q231 223 249 236L386 335"
            stroke="#b1d1ff"
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M73 160L184 236L218 249L389 158V336Q389 345 377 345H85Q73 345 73 336Z"
            fill="url(#post-dots)"
            opacity=".24"
          />
          <path d="M98 335H364" stroke="#123e96" opacity=".35" strokeDasharray="3 3" />
          <g transform="translate(231 257)">
            <circle cy="6" r="30" fill="#06163b" opacity=".35" />
            <circle cy="2" r="29" fill="#161f38" />
            <circle r="29" fill="url(#post-rim)" />
            <circle r="26" fill="url(#post-seal)" stroke="#11182b" />
            <circle r="23" stroke="#8790a4" strokeWidth=".6" fill="none" />
            <g transform="translate(-19 -19) scale(.59375)">
              <g
                fill="#16171b"
                stroke="#7facff"
                strokeWidth="2.7"
                strokeLinejoin="round"
                transform="translate(1 1) scale(.96875)"
              >
                <path d="M1 20Q1 1 20 1H63V44Q63 63 44 63H1Z" />
              </g>
              <g transform="translate(7.330 15.880) scale(0.46 0.52)">
                <path
                  fill="#f6f3ea"
                  fillRule="evenodd"
                  d="M3 57C6 34 26 20 43 19Q22 31 21 57ZM4 32Q11 5 40 5C68 5 68 33 43 38L53 57H36L31 34C51 32 55 13 37 15Q17 16 4 32Z"
                />
                <path fill="#7facff" d="M56 5H108Q105 16 92 16H87L78 57H63L72 16H65Q63 9 56 5Z" />
              </g>
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
