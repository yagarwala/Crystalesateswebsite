import { useId } from "react";

export type FlagCountry = "in" | "tz" | "us";

const LABEL: Record<FlagCountry, string> = {
  in: "India",
  tz: "Tanzania",
  us: "United States",
};

/** Simplified 3:2 flags. Artwork is deliberately reduced so it holds at 18×12. */
export function Flag({ country, className = "" }: { country: FlagCountry; className?: string }) {
  const clip = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 18 12"
      width={18}
      height={12}
      role="img"
      aria-label={LABEL[country]}
      className={`inline-block shrink-0 rounded-[1px] ${className}`}
    >
      <defs>
        <clipPath id={clip}>
          <rect width="18" height="12" rx="1" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {country === "in" && (
          <>
            <rect width="18" height="4" fill="#FF9933" />
            <rect y="4" width="18" height="4" fill="#FFFFFF" />
            <rect y="8" width="18" height="4" fill="#138808" />
            <circle cx="9" cy="6" r="1.6" fill="none" stroke="#000080" strokeWidth="0.5" />
          </>
        )}
        {country === "tz" && (
          <>
            <rect width="18" height="12" fill="#1EB53A" />
            <polygon points="0,12 18,12 18,0" fill="#00A3DD" />
            <line x1="-1" y1="13" x2="19" y2="-1" stroke="#FCD116" strokeWidth="3.15" />
            <line x1="-1" y1="13" x2="19" y2="-1" stroke="#000000" strokeWidth="1.85" />
          </>
        )}
        {country === "us" && (
          <>
            <rect width="18" height="12" fill="#B22234" />
            {Array.from({ length: 6 }, (_, i) => (
              <rect key={i} y={(i * 2 + 1) * (12 / 13)} width="18" height={12 / 13} fill="#FFFFFF" />
            ))}
            <rect width="8" height="6.5" fill="#3C3B6E" />
          </>
        )}
      </g>
      <rect width="18" height="12" rx="1" fill="none" stroke="rgba(28,27,26,0.15)" strokeWidth="1" />
    </svg>
  );
}
