interface BrandMarkProps {
  className?: string;
  showAdsBadge?: boolean;
}

export function BrandMark({
  className = "h-[22px] w-auto",
  showAdsBadge = true,
}: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <img
        src="./zdots/3.png"
        alt="ZDOTS"
        width={116}
        height={50}
        className={`block dark:hidden shrink-0 -translate-y-[1.5px] object-contain ${className}`}
      />
      <img
        src="./zdots/4.png"
        alt="ZDOTS"
        width={116}
        height={50}
        className={`hidden dark:block shrink-0 -translate-y-[1.5px] object-contain ${className}`}
      />
      {showAdsBadge && (
        <span className="rounded-full border border-line/80 bg-mist px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-accent">
          Ads
        </span>
      )}
    </span>
  );
}
