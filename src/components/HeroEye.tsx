'use client';

export default function HeroEye() {
  return (
    <div className="relative w-32 h-32 mx-auto mb-8">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        style={{
          animation: 'pulse 2s infinite',
        }}
      >
        {/* Eye outline */}
        <ellipse
          cx="50"
          cy="50"
          rx="40"
          ry="25"
          fill="none"
          stroke="#6CC24A"
          strokeWidth="3"
        />
        
        {/* Iris */}
        <circle
          cx="50"
          cy="50"
          r="15"
          fill="#4EA83A"
        />
        
        {/* Pupil */}
        <circle
          cx="50"
          cy="50"
          r="8"
          fill="#0F1B14"
        />
        
        {/* Highlight */}
        <circle
          cx="45"
          cy="45"
          r="3"
          fill="#FFFFFF"
          opacity="0.8"
        />
        
        {/* Upper eyelid */}
        <ellipse
          cx="50"
          cy="35"
          rx="42"
          ry="20"
          fill="#F7FAF8"
          className="eyelid"
          style={{
            transformOrigin: '50% 50%',
            animation: 'blink 6s infinite',
          }}
        />
        
        {/* Lower eyelid */}
        <ellipse
          cx="50"
          cy="65"
          rx="42"
          ry="20"
          fill="#F7FAF8"
          className="eyelid"
          style={{
            transformOrigin: '50% 50%',
            animation: 'blink 6s infinite',
          }}
        />
      </svg>
      
      <style jsx>{`
        @keyframes blink {
          0%, 97%, 100% {
            transform: scaleY(1);
          }
          98% {
            transform: scaleY(0.06);
          }
        }
        
        .eyelid {
          transform-origin: 50% 50%;
          animation: blink 6s infinite;
        }
        
        @media (prefers-reduced-motion: reduce) {
          .eyelid {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
