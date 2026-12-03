import React from "react";

// Custom geometric Nusantara Songket strip echoing Ahli Kumpulan 6's official poster
export default function SongketBorder({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-full overflow-hidden select-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 600 14"
        preserveAspectRatio="none"
        className="h-3 w-full"
        fill="none"
      >
        <defs>
          <pattern
            id="songket-diamond"
            x="0"
            y="0"
            width="28"
            height="14"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M14 1 L26 7 L14 13 L2 7 Z"
              stroke="#E5B654"
              strokeWidth="1.2"
              fill="rgba(229, 182, 84, 0.16)"
            />
            <circle cx="14" cy="7" r="2.1" fill="#38D3B8" />
            <path
              d="M0 7 L2 7 M26 7 L28 7"
              stroke="#E5B654"
              strokeWidth="1"
              opacity="0.7"
            />
          </pattern>
        </defs>
        <rect width="600" height="14" fill="url(#songket-diamond)" />
      </svg>
    </div>
  );
}
