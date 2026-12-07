"use client";

import { useId } from "react";

import { cn } from "@/lib/utils";

export function Seal({
  className,
  spin = true,
}: {
  className?: string;
  spin?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  const pathId = `seal-path-${id}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 240"
      fill="none"
      className={cn("text-current", className)}
    >
      <g
        className={spin ? "animate-spin-slow" : undefined}
        style={{ transformOrigin: "120px 120px" }}
      >
        <circle
          cx="120"
          cy="120"
          r="112"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeDasharray="1 7"
        />
        <circle
          cx="120"
          cy="120"
          r="95"
          stroke="currentColor"
          strokeWidth="0.8"
          opacity="0.55"
        />
        <path
          id={pathId}
          d="M 120,120 m -82,0 a 82,82 0 1,1 164,0 a 82,82 0 1,1 -164,0"
        />
        <text
          fill="currentColor"
          fontSize="7.4"
          letterSpacing="3.1"
          fontFamily="var(--font-geist-mono)"
        >
          <textPath href={`#${pathId}`}>
            CIPHERNOTE · NOTES · JOURNAL · WORKSPACE ·
          </textPath>
        </text>
      </g>
      <circle
        cx="120"
        cy="120"
        r="52"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.4"
      />
      <circle
        cx="120"
        cy="120"
        r="47"
        stroke="currentColor"
        strokeWidth="0.8"
        opacity="0.2"
      />
      <path
        d="M120 100c-7.9 0-14.3 6.4-14.3 14.3 0 5.5 3.1 10.3 7.6 12.7v12.6h13.4V127c4.5-2.4 7.6-7.2 7.6-12.7 0-7.9-6.4-14.3-14.3-14.3Z"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="120" cy="115" r="3.2" fill="currentColor" />
    </svg>
  );
}
