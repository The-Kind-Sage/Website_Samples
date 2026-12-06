export function Logo({ className = "", variant = "default" }: { className?: string; variant?: "default" | "light" }) {
  const fg = variant === "light" ? "white" : "currentColor";
  return (
    <span className={`inline-flex items-baseline gap-2 font-display ${className}`} style={{ color: fg }}>
      <span className="text-[1.55rem] font-semibold leading-none tracking-[-0.02em]">
        Edu<span className="font-normal italic">Thru</span>
      </span>
      <span className="translate-y-[-2px] text-[0.62rem] font-bold uppercase tracking-[0.22em] opacity-60">
        ·&nbsp;NP
      </span>
    </span>
  );
}
