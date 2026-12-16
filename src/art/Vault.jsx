export default function Vault() {
  return (
    <svg
      className="sim-art vault-box"
      viewBox="0 0 544 410"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="v-chrome" x1=".2" y1="0" x2=".8" y2="1">
          <stop stopColor="#eee" />
          <stop offset=".19" stopColor="#8893a6" />
          <stop offset=".26" stopColor="#485269" />
          <stop offset=".47" stopColor="#bac7df" />
          <stop offset=".62" stopColor="#eef2f9" />
          <stop offset=".82" stopColor="#667089" />
          <stop offset="1" stopColor="#434758" />
        </linearGradient>
        <linearGradient id="v-body" x1="0" y1="0" x2=".75" y2="1">
          <stop stopColor="#545e6d" />
          <stop offset=".5" stopColor="#353b49" />
          <stop offset="1" stopColor="#181c27" />
        </linearGradient>
        <linearGradient id="v-rail">
          <stop stopColor="#464f62" />
          <stop offset=".18" stopColor="#ecf3fc" />
          <stop offset=".35" stopColor="#a1b6d4" />
          <stop offset=".68" stopColor="#667084" />
          <stop offset="1" stopColor="#272f42" />
        </linearGradient>
        <linearGradient id="v-cobalt">
          <stop stopColor="#1634a0" />
          <stop offset=".24" stopColor="#447dff" />
          <stop offset=".47" stopColor="#76b1ff" />
          <stop offset=".72" stopColor="#2555db" />
          <stop offset="1" stopColor="#1c3b85" />
        </linearGradient>
        <radialGradient id="v-inside">
          <stop stopColor="#233b64" />
          <stop offset="1" stopColor="#070b13" />
        </radialGradient>
        <radialGradient id="v-face" cx=".46" cy=".38" r=".67">
          <stop stopColor="#566679" />
          <stop offset=".84" stopColor="#263041" />
          <stop offset="1" stopColor="#151a23" />
        </radialGradient>
        <clipPath id="v-window">
          <circle cx="265" cy="208" r="130" />
        </clipPath>
        <g id="metalcoin">
          <rect x="-39" y="-1" width="78" height="10" fill="url(#v-rail)" />
          <ellipse cy="9" rx="39" ry="7" fill="url(#v-rail)" />
          <ellipse rx="39" ry="7" fill="#dce3ea" stroke="#f7f9ff" />
          <ellipse rx="32" ry="4" stroke="#8994a5" fill="#b8c3cb" />
        </g>
      </defs>
      <g className="vault-shift">
        <ellipse cx="271" cy="389" rx="187" ry="15" fill="#090a0d" />
        <rect x="123" y="348" width="63" height="43" rx="9" fill="url(#v-rail)" />
        <rect x="356" y="348" width="63" height="43" rx="9" fill="url(#v-rail)" />
        <rect
          x="92"
          y="23"
          width="370"
          height="352"
          rx="41"
          fill="#222b3c"
          stroke="#5f6879"
          strokeWidth="2"
        />
        <rect
          x="83"
          y="32"
          width="367"
          height="346"
          rx="35"
          fill="url(#v-body)"
          stroke="url(#v-chrome)"
          strokeWidth="4"
        />
        <rect
          x="95"
          y="44"
          width="343"
          height="322"
          rx="27"
          stroke="#0a1018"
          fill="none"
          strokeWidth="1.8"
        />
        <circle cx="119" cy="67" r="10" fill="#111722" />
        <circle cx="119" cy="67" r="7.3" fill="url(#v-chrome)" />
        <path d="M116 70l6-6" stroke="#262838" strokeWidth="2" />
        <circle cx="119" cy="343" r="10" fill="#111722" />
        <circle cx="119" cy="343" r="7.3" fill="url(#v-chrome)" />
        <path d="M116 346l6-6" stroke="#262838" strokeWidth="2" />
        <circle cx="414" cy="67" r="10" fill="#111722" />
        <circle cx="414" cy="67" r="7.3" fill="url(#v-chrome)" />
        <path d="M411 70l6-6" stroke="#262838" strokeWidth="2" />
        <circle cx="414" cy="343" r="10" fill="#111722" />
        <circle cx="414" cy="343" r="7.3" fill="url(#v-chrome)" />
        <path d="M411 346l6-6" stroke="#262838" strokeWidth="2" />
        <circle cx="265" cy="208" r="148" fill="url(#v-chrome)" stroke="#121928" strokeWidth="4" />
        <circle cx="265" cy="208" r="135" fill="url(#v-inside)" stroke="#151923" strokeWidth="5" />
        <g clipPath="url(#v-window)">
          <path d="M117 265H418V280H117Z" fill="url(#v-chrome)" />
          <path d="M117 280H418V330H117Z" fill="#141a2a" />
          <g transform="translate(190 250)">
            <use href="#metalcoin" y="0" />
            <use href="#metalcoin" y="-10" />
            <use href="#metalcoin" y="-20" />
            <use href="#metalcoin" y="-30" />
            <use href="#metalcoin" y="-40" />
            <use href="#metalcoin" y="-50" />
          </g>
          <g transform="translate(264 250)">
            <use href="#metalcoin" y="0" />
            <use href="#metalcoin" y="-10" />
            <use href="#metalcoin" y="-20" />
            <use href="#metalcoin" y="-30" />
            <use href="#metalcoin" y="-40" />
            <use href="#metalcoin" y="-50" />
            <use href="#metalcoin" y="-60" />
            <use href="#metalcoin" y="-70" />
            <use href="#metalcoin" y="-80" />
          </g>
          <g transform="translate(338 250)">
            <use href="#metalcoin" y="0" />
            <use href="#metalcoin" y="-10" />
            <use href="#metalcoin" y="-20" />
            <use href="#metalcoin" y="-30" />
          </g>
          <g className="vault-taka" transform="translate(282 226)">
            <circle r="46" cx="5" fill="#132e75" />
            <circle r="46" fill="#2461dc" stroke="#a2cbff" strokeWidth="3" />
            <circle r="39" fill="none" stroke="#8dbbff" strokeWidth="2" />
            <path
              d="M-16 -22Q-5 -22 -6 -9L-5 9Q-4 27 12 15Q27 2 15 -3Q9 -5 8 1M-19 -9H12"
              fill="none"
              stroke="#f6f7ff"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </g>
          <path d="M229 111H301" stroke="#80bbff" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g className="door-face">
          <circle cx="265" cy="211" r="144" fill="#15191f" />
          <circle
            cx="265"
            cy="205"
            r="143"
            fill="url(#v-chrome)"
            stroke="#c6d2ea"
            strokeWidth="2"
          />
          <circle cx="265" cy="205" r="130" fill="url(#v-face)" stroke="#19212c" strokeWidth="3" />
          <circle cx="265" cy="205" r="119" fill="none" stroke="#61748f" strokeWidth="1.4" />
          <g className="vault-ticks">
            <path transform="rotate(0 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path transform="rotate(6 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(12 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(18 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(24 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(30 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path transform="rotate(36 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(42 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(48 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(54 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(60 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path transform="rotate(66 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(72 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(78 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(84 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path transform="rotate(90 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path transform="rotate(96 265 205)" d="M265 93v6" stroke="#9dacc1" strokeWidth="1.3" />
            <path
              transform="rotate(102 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(108 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(114 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path transform="rotate(120 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path
              transform="rotate(126 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(132 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(138 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(144 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path transform="rotate(150 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path
              transform="rotate(156 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(162 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(168 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(174 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path transform="rotate(180 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path
              transform="rotate(186 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(192 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(198 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(204 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path transform="rotate(210 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path
              transform="rotate(216 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(222 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(228 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(234 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path transform="rotate(240 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path
              transform="rotate(246 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(252 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(258 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(264 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path transform="rotate(270 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path
              transform="rotate(276 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(282 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(288 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(294 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path transform="rotate(300 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path
              transform="rotate(306 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(312 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(318 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(324 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path transform="rotate(330 265 205)" d="M265 93v13" stroke="#fff" strokeWidth="2.7" />
            <path
              transform="rotate(336 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(342 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(348 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
            <path
              transform="rotate(354 265 205)"
              d="M265 93v6"
              stroke="#9dacc1"
              strokeWidth="1.3"
            />
          </g>
          <circle cx="265" cy="205" r="92" fill="#151d2b" stroke="url(#v-chrome)" strokeWidth="3" />
          <circle cx="265" cy="205" r="75" fill="url(#v-body)" stroke="#4a5365" strokeWidth="2" />
          <g className="vault-wheel">
            <g transform="rotate(0 265 205)">
              <rect
                x="257"
                y="117"
                width="18"
                height="80"
                rx="7"
                fill="#0006"
                transform="translate(4 5)"
              />
              <rect x="256" y="116" width="18" height="80" rx="7" fill="url(#v-rail)" />
              <rect
                x="252"
                y="114"
                width="26"
                height="37"
                rx="9"
                fill="url(#v-cobalt)"
                stroke="#84aaff"
                strokeWidth="1.2"
              />
              <rect x="252" y="145" width="26" height="7" rx="3" fill="url(#v-rail)" />
            </g>
            <g transform="rotate(72 265 205)">
              <rect
                x="257"
                y="117"
                width="18"
                height="80"
                rx="7"
                fill="#0006"
                transform="translate(4 5)"
              />
              <rect x="256" y="116" width="18" height="80" rx="7" fill="url(#v-rail)" />
              <rect
                x="252"
                y="114"
                width="26"
                height="37"
                rx="9"
                fill="url(#v-cobalt)"
                stroke="#84aaff"
                strokeWidth="1.2"
              />
              <rect x="252" y="145" width="26" height="7" rx="3" fill="url(#v-rail)" />
            </g>
            <g transform="rotate(144 265 205)">
              <rect
                x="257"
                y="117"
                width="18"
                height="80"
                rx="7"
                fill="#0006"
                transform="translate(4 5)"
              />
              <rect x="256" y="116" width="18" height="80" rx="7" fill="url(#v-rail)" />
              <rect
                x="252"
                y="114"
                width="26"
                height="37"
                rx="9"
                fill="url(#v-cobalt)"
                stroke="#84aaff"
                strokeWidth="1.2"
              />
              <rect x="252" y="145" width="26" height="7" rx="3" fill="url(#v-rail)" />
            </g>
            <g transform="rotate(216 265 205)">
              <rect
                x="257"
                y="117"
                width="18"
                height="80"
                rx="7"
                fill="#0006"
                transform="translate(4 5)"
              />
              <rect x="256" y="116" width="18" height="80" rx="7" fill="url(#v-rail)" />
              <rect
                x="252"
                y="114"
                width="26"
                height="37"
                rx="9"
                fill="url(#v-cobalt)"
                stroke="#84aaff"
                strokeWidth="1.2"
              />
              <rect x="252" y="145" width="26" height="7" rx="3" fill="url(#v-rail)" />
            </g>
            <g transform="rotate(288 265 205)">
              <rect
                x="257"
                y="117"
                width="18"
                height="80"
                rx="7"
                fill="#0006"
                transform="translate(4 5)"
              />
              <rect x="256" y="116" width="18" height="80" rx="7" fill="url(#v-rail)" />
              <rect
                x="252"
                y="114"
                width="26"
                height="37"
                rx="9"
                fill="url(#v-cobalt)"
                stroke="#84aaff"
                strokeWidth="1.2"
              />
              <rect x="252" y="145" width="26" height="7" rx="3" fill="url(#v-rail)" />
            </g>
            <circle
              cx="265"
              cy="205"
              r="40"
              fill="url(#v-chrome)"
              stroke="#171d28"
              strokeWidth="2"
            />
            <circle cx="265" cy="205" r="31" fill="url(#v-face)" stroke="#171e2c" strokeWidth="2" />
            <circle cx="265" cy="205" r="20" fill="#162237" stroke="#568cf6" strokeWidth="4" />
            <circle cx="265" cy="205" r="10" fill="url(#v-chrome)" />
          </g>
          <path d="M256 81H274L265 94Z" fill="#91c5ff" />
          <g className="inside-door">
            <circle
              cx="265"
              cy="205"
              r="144"
              fill="url(#v-rail)"
              stroke="#181f2d"
              strokeWidth="3"
            />
            <circle
              cx="265"
              cy="205"
              r="123"
              fill="url(#v-face)"
              stroke="#c0cee3"
              strokeWidth="4"
            />
            <g transform="rotate(0 265 205)">
              <rect
                x="249"
                y="68"
                width="32"
                height="92"
                rx="6"
                fill="url(#v-rail)"
                stroke="#122038"
                strokeWidth="2"
              />
              <circle cx="220" cy="120" r="7" fill="#94a0b1" />
            </g>
            <g transform="rotate(45 265 205)">
              <rect
                x="249"
                y="68"
                width="32"
                height="92"
                rx="6"
                fill="url(#v-rail)"
                stroke="#122038"
                strokeWidth="2"
              />
              <circle cx="220" cy="120" r="7" fill="#94a0b1" />
            </g>
            <g transform="rotate(90 265 205)">
              <rect
                x="249"
                y="68"
                width="32"
                height="92"
                rx="6"
                fill="url(#v-rail)"
                stroke="#122038"
                strokeWidth="2"
              />
              <circle cx="220" cy="120" r="7" fill="#94a0b1" />
            </g>
            <g transform="rotate(135 265 205)">
              <rect
                x="249"
                y="68"
                width="32"
                height="92"
                rx="6"
                fill="url(#v-rail)"
                stroke="#122038"
                strokeWidth="2"
              />
              <circle cx="220" cy="120" r="7" fill="#94a0b1" />
            </g>
            <g transform="rotate(180 265 205)">
              <rect
                x="249"
                y="68"
                width="32"
                height="92"
                rx="6"
                fill="url(#v-rail)"
                stroke="#122038"
                strokeWidth="2"
              />
              <circle cx="220" cy="120" r="7" fill="#94a0b1" />
            </g>
            <g transform="rotate(225 265 205)">
              <rect
                x="249"
                y="68"
                width="32"
                height="92"
                rx="6"
                fill="url(#v-rail)"
                stroke="#122038"
                strokeWidth="2"
              />
              <circle cx="220" cy="120" r="7" fill="#94a0b1" />
            </g>
            <g transform="rotate(270 265 205)">
              <rect
                x="249"
                y="68"
                width="32"
                height="92"
                rx="6"
                fill="url(#v-rail)"
                stroke="#122038"
                strokeWidth="2"
              />
              <circle cx="220" cy="120" r="7" fill="#94a0b1" />
            </g>
            <g transform="rotate(315 265 205)">
              <rect
                x="249"
                y="68"
                width="32"
                height="92"
                rx="6"
                fill="url(#v-rail)"
                stroke="#122038"
                strokeWidth="2"
              />
              <circle cx="220" cy="120" r="7" fill="#94a0b1" />
            </g>
            <circle
              cx="265"
              cy="205"
              r="69"
              fill="url(#v-chrome)"
              stroke="#111a2b"
              strokeWidth="5"
            />
            <circle cx="265" cy="205" r="56" fill="#364358" />
            <circle cx="265" cy="205" r="32" fill="url(#v-cobalt)" />
          </g>
        </g>
        <g transform="translate(0 110)">
          <rect x="384" y="18" width="43" height="34" fill="url(#v-chrome)" rx="7" />
          <rect
            x="405"
            y="0"
            width="28"
            height="70"
            rx="7"
            fill="url(#v-rail)"
            stroke="#1b2331"
            strokeWidth="2"
          />
          <path d="M406 17H432M406 53H432" stroke="#192844" strokeWidth="3" />
        </g>
        <g transform="translate(0 244)">
          <rect x="384" y="18" width="43" height="34" fill="url(#v-chrome)" rx="7" />
          <rect
            x="405"
            y="0"
            width="28"
            height="70"
            rx="7"
            fill="url(#v-rail)"
            stroke="#1b2331"
            strokeWidth="2"
          />
          <path d="M406 17H432M406 53H432" stroke="#192844" strokeWidth="3" />
        </g>
        <rect x="237" y="354" width="57" height="5" rx="2.5" fill="#101624" />
        <rect className="bank-led" x="239" y="355" width="52" height="3" rx="2" fill="#4b8cff" />
      </g>
    </svg>
  );
}
