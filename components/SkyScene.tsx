/**
 * The golden-hour scene behind the hero. Pure CSS and SVG: a low sun, two
 * layers of hills, a runway running to the horizon. No 3D library, no images,
 * so it costs almost nothing and cannot fail to load.
 */
export default function SkyScene() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="sky__sun" />
      <div className="sky__runway" />
      <svg className="sky__hills" viewBox="0 0 1440 260" preserveAspectRatio="none">
        <path d="M0 210 L180 168 L330 196 L520 150 L700 190 L880 156 L1060 198 L1240 164 L1440 200 L1440 260 L0 260 Z" fill="#231a33" opacity="0.85" />
        <path d="M0 236 L200 210 L420 238 L640 206 L860 240 L1080 212 L1300 242 L1440 224 L1440 260 L0 260 Z" fill="#150f22" />
      </svg>
      <div className="sky__grain" />
    </div>
  );
}
