import { useState } from "react";

// A lightweight stand-in for the YouTube player: it shows the video's thumbnail
// and a play button, and only loads YouTube's player (about 1 MB) once clicked.
export default function YouTubeEmbed({ id, title, className = "" }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const frameStyle = `aspect-video w-full max-w-3xl rounded-xl border-0 shadow-lg ${className} border-1 border-royal-purple`;

  if (isPlaying) {
    return (
      <iframe
        className={frameStyle}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Play video: ${title}`}
      className={`group relative block cursor-pointer overflow-hidden bg-black p-0 ${frameStyle}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        width={480}
        height={360}
        loading="lazy"
        decoding="async"
        className="v2-img absolute inset-0 size-full object-cover transition-opacity group-hover:opacity-90"
      />
      {/* YouTube-style play button */}
      <span className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 68 48"
          aria-hidden="true"
          className="h-12 w-[68px] drop-shadow-lg transition-transform motion-safe:group-hover:scale-110"
        >
          <path
            d="M66.5 7.7c-.8-2.9-3-5.2-5.9-6C55.3.3 34 .3 34 .3S12.7.3 7.4 1.7c-2.9.8-5.1 3.1-5.9 6C0 13 0 24 0 24s0 11 1.5 16.3c.8 2.9 3 5.2 5.9 6C12.7 47.7 34 47.7 34 47.7s21.3 0 26.6-1.4c2.9-.8 5.1-3.1 5.9-6C68 35 68 24 68 24s0-11-1.5-16.3z"
            fill="#ff0000"
          />
          <path d="M45 24 27 14v20z" fill="#fff" />
        </svg>
      </span>
    </button>
  );
}
