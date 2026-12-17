export function WaveTop({ fill = "#C22D2D", className = "" }: { fill?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-[52px] w-full sm:h-[76px] lg:h-[100px] ${className}`}
    >
      <path
        fill={fill}
        d="M0,64 C180,110 330,8 560,40 C790,72 870,118 1080,76 C1230,45 1340,10 1440,26 L1440,110 L0,110 Z"
      />
    </svg>
  );
}

export function WaveBottom({ fill = "#C22D2D", className = "" }: { fill?: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-[52px] w-full sm:h-[76px] lg:h-[100px] ${className}`}
    >
      <path
        fill={fill}
        d="M0,46 C200,86 360,12 600,44 C840,76 960,104 1180,62 C1300,40 1380,26 1440,34 L1440,0 L0,0 Z"
      />
    </svg>
  );
}

/** Decorative brand wave lines (used inside red panels) */
export function WaveLines({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true" className={className}>
      <path fill="rgba(255,255,255,0.08)" d="M0,224 C280,160 460,64 760,120 C1020,168 1180,288 1440,200 L1440,320 L0,320 Z" />
      <path fill="rgba(255,255,255,0.1)" d="M0,270 C300,210 520,140 820,196 C1080,244 1220,320 1440,260 L1440,320 L0,320 Z" />
      <path fill="rgba(255,255,255,0.14)" d="M0,304 C340,262 600,220 900,262 C1140,296 1280,320 1440,300 L1440,320 L0,320 Z" />
    </svg>
  );
}
