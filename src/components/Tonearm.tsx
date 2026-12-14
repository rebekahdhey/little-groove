
interface TonearmProps {
  isPlaying: boolean
  progress?: number
}

const REST_ANGLE = -5
const START_ANGLE = 15
const END_ANGLE = 36

function Tonearm({ isPlaying, progress = 0 }: TonearmProps) {
  const clamped = Math.min(1, Math.max(0, progress))

  const angle = isPlaying
    ? START_ANGLE + clamped * (END_ANGLE - START_ANGLE)
    : REST_ANGLE

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-20"
    >
      {/* Rotating group */}
      <div
        className="absolute origin-top drop-shadow-md transition-transform duration-700 ease-soft motion-reduce:transition-none"
        style={{
          left: "98%",
          top: "6%",
          width: 0,
          height: "82%",
          transform: `rotate(${angle}deg)`,
        }}
      >
        {/* Arm bar */}
        <div className="absolute inset-y-0 left-0 w-2 -translate-x-1/2 rounded-full bg-linear-to-r from-neutral-100 to-neutral-300 ring-1 ring-black/10" />

        {/* Headshell */}
        <div className="absolute bottom-0 left-0 h-7 w-5 -translate-x-1/2 translate-y-1/3 rounded-md bg-blush ring-1 ring-black/10" />
      </div>

      {/* Pivot base */}
      <div
        className="absolute size-[13%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-lg ring-1 ring-black/10"
        style={{ left: "98%", top: "6%" }}
      >
        {/* Center dot */}
        <div className="absolute left-1/2 top-1/2 size-1/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
      </div>
    </div>
  )
}

export default Tonearm
