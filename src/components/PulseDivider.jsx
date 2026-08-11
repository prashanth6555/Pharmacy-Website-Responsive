export default function PulseDivider({ className = "" }) {
  return (
    <div className={`w-full overflow-hidden ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="w-full h-8 sm:h-10"
      >
        <polyline
          points="0,20 260,20 300,20 320,4 340,36 360,20 400,20 440,20 460,8 480,32 500,20 540,20 1200,20"
          fill="none"
          stroke="#CFE6DE"
          strokeWidth="2"
        />
        <polyline
          points="0,20 260,20 300,20 320,4 340,36 360,20 400,20 440,20 460,8 480,32 500,20 540,20 1200,20"
          fill="none"
          stroke="#0F6B5C"
          strokeWidth="2"
          strokeDasharray="1000"
          className="animate-dashMove"
        />
      </svg>
    </div>
  );
}
