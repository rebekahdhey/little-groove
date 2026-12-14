import { useState } from "react"
import VinylRecord from "./VinylRecord"
import { sampleTrack } from "../data/sampleTrack"
import Tonearm from "./Tonearm"

function Turntable() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)

  return (
    <div className="relative mx-auto w-full max-w-md rounded-[2.5rem] bg-white/70 p-6 shadow-xl ring-1 ring-black/5 backdrop-blur-xl sm:p-8">
      {/* Platter */}
      <div className="relative mx-auto flex aspect-square w-full items-center justify-center rounded-full bg-cream shadow-inner ring-1 ring-black/5">
        <VinylRecord
          artwork={sampleTrack.artwork}
          title={sampleTrack.title}
          isPlaying={isPlaying}
        />

        {/* Light sheen: sits on top and stays still while the record spins */}
        <div
          aria-hidden="true"
          className="vinyl-sheen pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        />

        <Tonearm isPlaying={isPlaying} progress={progress} />
      </div>

      {/* Track info and play button */}
      <div className="mt-8 text-center">
        <p className="text-lg font-semibold tracking-tight">
          {sampleTrack.title}
        </p>
        <p className="mt-0.5 text-sm text-mute">{sampleTrack.artist}</p>

        <button
          type="button"
          onClick={() => setIsPlaying((playing) => !playing)}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="mx-auto mt-6 flex size-14 items-center justify-center rounded-full bg-ink text-lg text-cream shadow-lg transition duration-300 ease-soft hover:scale-105 active:scale-95"
        >
          {isPlaying ? "❚❚" : "▶"}
        </button>

        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
          aria-label="Test progress"
          className="mt-6 w-full accent-ink"
        />
        <p className="mt-1 text-xs text-mute">Test slider: drag to move the needle</p>
      </div>
    </div>
  )
}

export default Turntable