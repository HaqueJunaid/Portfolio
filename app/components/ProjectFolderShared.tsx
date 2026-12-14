import type { FolderTabProps, PreviewVariant } from "@/app/types";

export function FolderTab({
  label,
  borderBgClass,
  fillBgClass,
  textClass,
  positionClass = "left-0",
  flushLeft = false,
}: FolderTabProps) {
  return (
    <div className={`absolute top-0 z-10 h-[36px] ${positionClass}`}>
      <div className="relative h-full px-6 sm:px-9 flex items-center gap-2">
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${borderBgClass} ${
            flushLeft ? "rounded-tl-2xl" : ""
          }`}
          style={{
            clipPath: flushLeft
              ? "polygon(0 0, calc(100% - 18px) 0, 100% 100%, 0 100%)"
              : "polygon(14px 0, calc(100% - 14px) 0, 100% 100%, 0 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className={`absolute top-[1px] right-[1px] bottom-0 left-[1px] ${fillBgClass} ${
            flushLeft ? "rounded-tl-[15px]" : ""
          }`}
          style={{
            clipPath: flushLeft
              ? "polygon(0 0, calc(100% - 17.5px) 0, 100% 100%, 0 100%)"
              : "polygon(13.5px 0, calc(100% - 13.5px) 0, 100% 100%, 0 100%)",
          }}
        />
        {/* Subtle top lip highlight inside folder tab */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[2px] left-5 right-6 h-[1px] bg-white/35"
        />
        <span
          aria-hidden="true"
          className={`relative z-10 size-1.5 rounded-full bg-current opacity-55 ${textClass}`}
        />
        <span
          className={`relative z-10 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase ${textClass}`}
        >
          {label}
        </span>
      </div>
    </div>
  );
}

export function ProjectPreview({ variant }: { variant: PreviewVariant }) {
  if (variant === "wresumes") {
    return (
      <div className="h-full w-full bg-[#16191f] text-stone-100 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-rose-400" />
            <span className="size-2 rounded-full bg-amber-300" />
            <span className="size-2 rounded-full bg-emerald-400" />
          </div>
          <span className="font-mono text-[10px] text-stone-400">
            wresumes.app/analyze
          </span>
        </div>
        <div className="grid grid-cols-12 gap-3 my-auto py-3 items-center">
          <div className="col-span-5 rounded-lg bg-white/5 border border-white/10 p-3 flex flex-col items-center justify-center">
            <div className="size-16 rounded-full border-4 border-sky-400 flex items-center justify-center font-head text-xl text-white">
              92%
            </div>
            <span className="mt-2 font-mono text-[9px] tracking-wider uppercase text-sky-300">
              ATS SCORE
            </span>
          </div>
          <div className="col-span-7 space-y-2.5">
            {["Impact Metrics", "Keyword Fit", "Clarity & Layout"].map(
              (item, idx) => (
                <div key={item} className="space-y-1">
                  <div className="flex justify-between font-mono text-[9px] text-stone-300">
                    <span>{item}</span>
                    <span>{94 - idx * 4}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-400"
                      style={{ width: `${94 - idx * 4}%` }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-emerald-300">
          <span>+ 6 ACTIONABLE SUGGESTIONS</span>
          <span>READY</span>
        </div>
      </div>
    );
  }

  if (variant === "nooter") {
    return (
      <div className="h-full w-full bg-[#faf9f6] text-stone-900 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
          <span className="font-mono text-[10px] text-stone-500">
            notes / architecture.md
          </span>
          <span className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-stone-900 text-white">
            CMD + K
          </span>
        </div>
        <div className="grid grid-cols-12 gap-3 my-auto py-2 h-full">
          <div className="col-span-4 border-r border-stone-200 pr-2 space-y-2 pt-1">
            {["System Design", "Sprint Notes", "CLI Cheatsheet", "API Keys"].map(
              (note, idx) => (
                <div
                  key={note}
                  className={`px-2 py-1 rounded text-[10px] font-mono truncate ${
                    idx === 0
                      ? "bg-amber-200 text-stone-950 font-medium"
                      : "text-stone-500"
                  }`}
                >
                  {note}
                </div>
              )
            )}
          </div>
          <div className="col-span-8 pt-1 space-y-2">
            <p className="font-head text-sm text-stone-900"># Event Queue</p>
            <div className="h-2 w-11/12 rounded bg-stone-200" />
            <div className="h-2 w-4/5 rounded bg-stone-200" />
            <div className="mt-2 rounded bg-stone-900 text-emerald-300 font-mono text-[9px] p-2">
              npm run sync --instant
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "cloud") {
    return (
      <div
        className="h-full w-full bg-[#f5f4ef] text-stone-900 p-4 flex flex-col justify-between"
        style={{
          backgroundImage: "radial-gradient(#d6d3cb 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-wider text-stone-600 bg-white px-2 py-0.5 rounded border border-stone-300">
            AWS MULTI-REGION VPC
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
            <span className="size-1.5 rounded-full bg-emerald-600" />
            HEALTHY
          </span>
        </div>
        <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
          {[
            { name: "ALB EDGE", sub: "us-east / eu-west" },
            { name: "ECS CLUSTER", sub: "6 containers" },
            { name: "TERRAFORM", sub: "0 drift" },
          ].map((node) => (
            <div
              key={node.name}
              className="rounded-lg bg-white border border-stone-300 p-2.5 shadow-xs flex flex-col justify-between"
            >
              <span className="size-2 rounded-full bg-amber-400 border border-amber-700" />
              <div className="mt-3">
                <p className="font-mono text-[10px] font-medium text-stone-900">
                  {node.name}
                </p>
                <p className="font-sans text-[10px] text-stone-500 mt-0.5">
                  {node.sub}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-stone-600">
          <span>BLUE / GREEN DEPLOY</span>
          <span>99.99% UPTIME</span>
        </div>
      </div>
    );
  }

  if (variant === "pipeline") {
    return (
      <div className="h-full w-full bg-[#18181b] text-stone-100 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <span className="font-mono text-[10px] text-stone-300">
            PRODUCTION PIPELINE #482
          </span>
          <span className="font-mono text-[9px] text-emerald-400">
            CANARY PASSED
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 my-auto py-4">
          {["BUILD", "TEST", "CANARY", "DEPLOY"].map((stage, idx) => (
            <div key={stage} className="flex items-center gap-2 flex-1">
              <div className="w-full rounded-md bg-white/5 border border-emerald-500/40 px-2 py-2.5 text-center">
                <span className="inline-block size-2 rounded-full bg-emerald-400 mb-1" />
                <p className="font-mono text-[9px] tracking-wider text-stone-200">
                  {stage}
                </p>
              </div>
              {idx < 3 && (
                <span className="font-mono text-xs text-stone-500">&rarr;</span>
              )}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between font-mono text-[9px] text-stone-400">
          <span>AUTO-ROLLBACK: ARMED</span>
          <span>DURATION: 1m 42s</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-[#11161b] text-stone-100 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <span className="font-mono text-[10px] text-emerald-300">
          TELEMETRY STREAM · gRPC
        </span>
        <span className="font-mono text-[9px] text-stone-400">LIVE</span>
      </div>
      <div className="my-auto py-2 space-y-3">
        <svg viewBox="0 0 260 64" aria-hidden="true" className="w-full h-14">
          <path
            d="M 4 50 L 32 42 L 58 46 L 86 24 L 114 34 L 144 18 L 172 28 L 200 12 L 228 22 L 256 14"
            fill="none"
            stroke="#34d399"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 4 56 L 36 52 L 72 54 L 108 44 L 144 48 L 180 38 L 216 42 L 256 36"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.8"
          />
        </svg>
        <div className="grid grid-cols-3 gap-2">
          {[
            { k: "P99 LATENCY", v: "14ms" },
            { k: "THROUGHPUT", v: "12.4k/s" },
            { k: "ERROR RATE", v: "0.01%" },
          ].map((stat) => (
            <div
              key={stat.k}
              className="rounded bg-white/5 border border-white/10 px-2 py-1.5"
            >
              <p className="font-mono text-[8px] text-stone-400">{stat.k}</p>
              <p className="font-head text-sm text-white mt-0.5">{stat.v}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
