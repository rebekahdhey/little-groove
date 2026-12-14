interface VinylRecordProps {
  artwork: string
  title: string
  isPlaying: boolean
}

function VinylRecord({ artwork, title, isPlaying }: VinylRecordProps) {
  return (
    <div
      className={`vinyl relative flex aspect-square w-[92%] items-center justify-center rounded-full shadow-2xl animate-record motion-reduce:animate-none ${
        isPlaying
          ? "[animation-play-state:running]"
          : "[animation-play-state:paused]"
      }`}
    >
      {/* Label with the album art */}
      <div className="relative aspect-square w-[36%] overflow-hidden rounded-full bg-blush ring-4 ring-black/40">
        <img
          src={artwork}
          alt={`${title} album art`}
          draggable={false}
          className="h-full w-full object-cover"
        />

        {/* Spindle hole */}
        <div className="absolute left-1/2 top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cream" />
      </div>
    </div>
  )
}

export default VinylRecord