export default function BackgroundFX() {
  return (
    <>
      <div className="bg-fx" aria-hidden="true">
        <div className="grid" />
        <div className="orb a" />
        <div className="orb b" />
      </div>
      <svg className="grain" aria-hidden="true">
        <filter id="n">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" />
        </filter>
        <rect width="100%" height="100%" filter="url(#n)" />
      </svg>
    </>
  );
}
