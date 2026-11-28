import { useId } from "react";
import { palette } from "./phases";
const image = "/forma/gallery.svg";
const ink = "#211c27",
  purple = "#6d28d9";
const mark = "M3 43V16L28 2L53 16L28 30V44L18 50V24L35 15L28 11L12 21V38Z";
function Mark({ x = 0, y = 0, size = 46, fill = ink }) {
  return (
    <svg x={x} y={y} width={size} height={size} viewBox="0 0 56 54">
      <path d={mark} fill={fill} />
    </svg>
  );
}
function Label({ x, y, children, ...props }) {
  return (
    <text x={x} y={y} className="bt-micro" {...props}>
      {children}
    </text>
  );
}
function PrintPhoto({ x, y, w, h }) {
  return (
    <image
      href={image}
      x={x}
      y={y}
      width={w}
      height={h}
      preserveAspectRatio="xMidYMid slice"
    />
  );
}
function Identity() {
  return (
    <>
      <rect width="320" height="193" rx="3" fill="#fffcf7" />
      <path d="M16 33H304M16 163H304" stroke="#d8d1c9" />
      <Label x="16" y="22">
        FORMA / DESIGN OFFICE
      </Label>
      <Label x="304" y="22" textAnchor="end">
        IDENTITY PLATE
      </Label>
      <g
        className="bt-guides"
        fill="none"
        stroke="#ac8aca"
        strokeWidth="1"
        strokeDasharray="3 4"
      >
        <path d="M16 63H300M16 133H300M76 40V155M253 40V155" />
        <circle cx="70" cy="99" r="42" />
        <path d="M28 99Q28 57 70 57M28 73V99M44 57H70" />
        <circle cx="28" cy="73" r="2.5" fill="#fff" />
        <circle cx="44" cy="57" r="2.5" fill="#fff" />
        <path d="M29 132L104 60" />
      </g>
      <g transform="translate(36 65) scale(1.2)">
        <path
          className="bt-mark-line"
          d={mark}
          fill="none"
          stroke={purple}
          strokeWidth="1.8"
          pathLength="1"
          strokeDasharray="1"
        />
        <path className="bt-mark-fill" d={mark} fill={purple} />
      </g>
      <text x="118" y="119" className="bt-word" fontSize="65">
        {Array.from("forma.").map((c, i) => (
          <tspan className="bt-letter" key={i}>
            {c}
          </tspan>
        ))}
      </text>
      <g className="bt-selection" fill="none" stroke={purple}>
        <rect x="112" y="67" width="154" height="62" strokeDasharray="3 3" />
        {[
          [112, 67],
          [266, 67],
          [112, 129],
          [266, 129],
        ].map(([x, y]) => (
          <rect
            key={x + "-" + y}
            x={x - 2}
            y={y - 2}
            width="4"
            height="4"
            fill="white"
          />
        ))}
      </g>
      <Label x="16" y="182">
        INTERIOR DESIGN CONCEPT
      </Label>
      <Label x="304" y="182" textAnchor="end">
        F / 01
      </Label>
    </>
  );
}
function Palette() {
  return (
    <>
      <rect width="186" height="81" rx="3" fill="#fffcf7" />
      <text x="12" y="27" className="bt-word" fontSize="24">
        Aa
      </text>
      <Label x="55" y="24">
        TYPE &amp; COLOUR
      </Label>
      {palette.map((col, i) => (
        <g className="bt-chip" key={col}>
          <rect x={12 + i * 33} y="36" width="32" height="24" fill={col} />
          <text x={13 + i * 33} y="71" fontSize="5.8" fontFamily="monospace">
            {col}
          </text>
        </g>
      ))}
    </>
  );
}
function Card() {
  return (
    <>
      <rect width="188" height="106" rx="3" fill="#34263f" />
      <Mark x={12} y={12} size={36} fill="#e6d7ba" />
      <text x="13" y="86" className="bt-word" fill="#fff6e4" fontSize="41">
        forma.
      </text>
      <Label x="174" y="94" textAnchor="end" fill="#eadbc8">
        INTERIORS
      </Label>
    </>
  );
}
function Website() {
  return (
    <>
      <rect width="340" height="245" rx="5" fill="#fffaf0" />
      <rect width="340" height="18" rx="4" fill="#eeeae8" />
      {[10, 17, 24].map((x) => (
        <circle key={x} cx={x} cy="9" r="1.8" fill="#aaa1a3" />
      ))}
      <text
        x="170"
        y="12"
        textAnchor="middle"
        fontFamily="monospace"
        fill="#534953"
        fontSize="7"
      >
        forma / studio preview
      </text>
      <foreignObject x="0" y="18" width="340" height="222">
        <div className="bt-site">
          <div className="bt-sitenav">
            <b>forma.</b>
            <span>Studio　 Work　 Contact</span>
          </div>
          <div className="bt-sitebody">
            <div>
              <small>INTERIOR DESIGN</small>
              <strong>
                Spaces made
                <br />
                for <i>living.</i>
              </strong>
              <p>Thoughtfully designed spaces for modern living.</p>
              <span className="bt-site-cta">Explore the studio</span>
            </div>
            <img src={image} alt="" />
          </div>
          <div className="bt-sitefoot">
            <span>Material studies</span>
            <i /> Stone　 ·　 Timber　 ·　 Light
          </div>
        </div>
      </foreignObject>
      <g className="bt-wire" fill="#e5e0e7">
        <rect y="18" width="340" height="227" fill="#fff" />
        <g className="bt-wire-piece">
          <rect x="14" y="28" width="43" height="9" />
          <rect x="227" y="30" width="97" height="4" />
        </g>
        <g className="bt-wire-piece">
          <rect x="14" y="77" width="130" height="13" />
          <rect x="14" y="96" width="101" height="13" />
          <rect x="14" y="126" width="132" height="5" />
          <rect x="14" y="153" width="55" height="14" />
        </g>
        <g className="bt-wire-piece">
          <rect x="174" y="52" width="152" height="148" fill="#eae5ee" />
          <path d="M174 52l152 148m0-148L174 200" stroke="#b5a7c2" />
        </g>
        <rect x="14" y="220" width="311" height="6" />
      </g>
    </>
  );
}
function Phone() {
  return (
    <>
      <rect width="100" height="184" rx="12" fill="#302b31" />
      <rect x="4" y="4" width="92" height="176" rx="9" fill="#f8f1e5" />
      <rect x="36" y="7" width="28" height="4" rx="2" fill="#302b31" />
      <text x="11" y="29" className="bt-word" fontSize="16">
        forma.
      </text>
      <path d="M78 21h9m-9 4h9" stroke={ink} />
      <text x="11" y="53" className="bt-word" fontSize="20">
        Spaces made
      </text>
      <text x="11" y="72" className="bt-word" fontStyle="italic" fontSize="20">
        for living.
      </text>
      <PrintPhoto x={10} y={81} w={80} h={66} />
      <rect x="11" y="156" width="54" height="13" fill={ink} />
      <text x="16" y="165" fontSize="7" fill="white">
        Explore studio
      </text>
      <g className="bt-feed">
        <rect x="6" y="16" width="88" height="155" fill="#f9f1e5" />
        <Label x="12" y="29">
          FORMA / JOURNAL
        </Label>
        <PrintPhoto x={9} y={36} w={82} h={93} />
        <text x="13" y="147" className="bt-word" fontSize="17">
          Live beautifully.
        </text>
        <path d="M13 156h59m-59 5h43" stroke="#a99581" strokeWidth="2" />
      </g>
    </>
  );
}
function Poster() {
  return (
    <>
      <rect width="132" height="169" fill="#eadac1" />
      <PrintPhoto x={0} y={0} w={132} h={103} />
      <text x="9" y="125" className="bt-word" fontSize="25">
        Live
      </text>
      <text x="9" y="146" className="bt-word" fontStyle="italic" fontSize="25">
        beautifully.
      </text>
      <Label x="9" y="162">
        FORMA / JOURNAL
      </Label>
    </>
  );
}
function Book() {
  return (
    <>
      <rect x="3" y="4" width="119" height="158" fill="#a89783" />
      <rect width="119" height="158" fill="#faf1df" />
      <rect x="4" width="2" height="158" fill="#d2c0a6" />
      <Label x="12" y="16">
        FORMA / EDITIONS
      </Label>
      <text x="12" y="42" className="bt-word" fontSize="22">
        Quiet spaces
      </text>
      <PrintPhoto x={12} y={53} w={95} h={87} />
      <Label x="12" y="151">
        MATERIAL STUDY
      </Label>
    </>
  );
}
function Growth() {
  return (
    <>
      <rect width="183" height="108" rx="4" fill="#fffdf8" />
      <Label x="12" y="17">
        VISIBILITY / ILLUSTRATIVE
      </Label>
      <text x="12" y="39" className="bt-word" fontSize="22">
        Search visibility
      </text>
      <path d="M12 75h159M12 59h159" stroke="#ebe2ed" />
      <path
        className="bt-chart"
        d="M14 74Q36 74 49 66T81 65T111 53T141 56T169 43"
        fill="none"
        stroke={purple}
        strokeWidth="2.5"
        pathLength="1"
        strokeDasharray="1"
      />
      <text x="12" y="95" fontSize="9">
        Local interiors
      </text>
      <text x="170" y="95" textAnchor="end" fontSize="9" fill={purple}>
        Keyword mapped
      </text>
    </>
  );
}
function Health() {
  return (
    <>
      <rect width="175" height="68" rx="3" fill="#332a40" />
      <Label x="10" y="15" fill="#f9efff">
        SITE HEALTH / SAMPLE
      </Label>
      {["Monitoring", "Security", "Backups", "Performance"].map((name, i) => (
        <g
          key={name}
          transform={`translate(${12 + (i % 2) * 78} ${32 + Math.floor(i / 2) * 18})`}
        >
          <path
            className="bt-check"
            d="m0 -3 3 3 5 -7"
            fill="none"
            stroke="#dbc398"
            strokeWidth="1.6"
          />
          <text x="12" fontSize="9.5" fill="#fff">
            {name}
          </text>
        </g>
      ))}
    </>
  );
}
export const layers = {
  identity: Identity,
  card: Card,
  palette: Palette,
  browser: Website,
  poster: Poster,
  book: Book,
  phone: Phone,
  growth: Growth,
  health: Health,
};
// Final printed-board layout, in artboard units. Mobile has a closer crop and fewer peripheral objects.
export const layouts = {
  wide: {
    identity: [457, 28, 0.68, 5],
    card: [530, 86, 0.84, 8],
    palette: [41, 391, 0.94, -4],
    browser: [61, 104, 1.12, -3],
    poster: [479, 209, 0.8, 8],
    book: [421, 279, 0.77, -8],
    phone: [552, 211, 0.99, 4],
    growth: [245, 352, 0.86, 0],
    health: [472, 405, 0.9, 0],
  },
  compact: {
    identity: [285, 24, 0.58, 4],
    card: [342, 71, 0.65, 6],
    palette: [19, 363, 0.78, -3],
    browser: [27, 108, 1, -2],
    poster: [305, 296, 0.54, 8],
    book: [270, 316, 0.54, -6],
    phone: [359, 214, 0.91, 4],
    growth: [177, 351, 0.69, 0],
    health: [341, 402, 0.75, 0],
  },
};
export function BrandScene({ compact }) {
  const uid = useId();
  const layout = layouts[compact ? "compact" : "wide"];
  return (
    <svg
      className="bt-svg"
      viewBox={compact ? "0 0 480 465" : "0 0 720 495"}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <pattern
          id={uid + "grid"}
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M22 0H0V22"
            fill="none"
            stroke="#8a739e"
            strokeOpacity=".16"
            strokeWidth=".75"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={"url(#" + uid + "grid)"} />
      <g className="bt-registration" stroke="#917f9a" fill="none">
        {(compact
          ? [
              [15, 15],
              [465, 15],
              [15, 448],
              [465, 448],
            ]
          : [
              [18, 18],
              [701, 18],
              [18, 475],
              [701, 475],
            ]
        ).map(([x, y]) => (
          <path key={x + "-" + y} d={`M${x - 5} ${y}h10m-5 -5v10`} />
        ))}
      </g>
      <g
        className="bt-plan"
        opacity="0"
        fill="none"
        stroke="#907d9f"
        strokeWidth="1"
      >
        <path d="M20 52h359v49h99v224H223v73H20ZM28 60h343v50h99v205H215v75H28ZM104 60v50h95m22 0h145M28 308h113v80m5-79v-65m0-25v-86m146 178v-97h70m24 0h39" />
        <path
          d="M40 419h330M40 415v8m330-8v8m-326-4 4-3m319 3-4 3"
          strokeDasharray="4 2"
        />
        <path d="M146 242a26 26 0 0 1 26-26v26zM201 110a20 20 0 0 1 20-20v20z" />
        <rect x="65" y="333" width="30" height="18" />
        <path d="M62 331v22h34v-22" />
      </g>
      {Object.entries(layers).map(([key, Layer]) => {
        const [x, y, k, r] = layout[key];
        return (
          <g key={key} className={"bt-depth bt-depth-" + key}>
            <g
              data-layer={key}
              transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}
            >
              <g className="bt-paper">
                <Layer />
              </g>
            </g>
          </g>
        );
      })}
      <g className="bt-cursor" opacity="0">
        <path
          d="M0 0l5 21 5-8 10-3z"
          fill={purple}
          stroke="white"
          strokeWidth="1.5"
        />
        <rect x="16" y="13" width="47" height="15" rx="3" fill={purple} />
        <text x="21" y="24" fill="white" fontSize="9">
          Designer
        </text>
      </g>
    </svg>
  );
}
