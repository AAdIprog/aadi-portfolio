/**
 * The golden-hour scene behind the hero. Pure CSS and SVG: a low sun, two
 * layers of hills, a runway running to the horizon. No 3D library, no images,
 * so it costs almost nothing and cannot fail to load.
 */
export default function SkyScene() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__sun" />
      <div className="sky__jet">
        <svg viewBox="0 0 300 122" role="presentation">
          <path
            d="M297 64 L262 56 L222 52 L210 46 L192 38 L170 38 L160 46 L120 50 L88 52 L74 14 L58 12 L44 50 L34 56 L28 64 L34 72 L56 76 L150 76 L232 72 Z"
            fill="#fff4e3"
          />
          <path d="M150 74 L44 108 L104 74 Z" fill="#fff4e3" />
          <path d="M46 74 L26 86 L50 78 Z" fill="#fff4e3" />
          <path d="M28 58 L2 64 L28 70 Z" fill="#ff7a2f" />
        </svg>
      </div>
      <div className="sky__runway" />
      <svg className="sky__hills" viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path d="M0 210 L180 168 L330 196 L520 150 L700 190 L880 156 L1060 198 L1240 164 L1440 200 L1440 260 L0 260 Z" fill="#33190f" opacity="0.85" />
        <path d="M0 236 L200 210 L420 238 L640 206 L860 240 L1080 212 L1300 242 L1440 224 L1440 260 L0 260 Z" fill="#1b0f0b" />
      </svg>
      <div className="sky__grain" />
    </div>
  );
}
