export default function YouTubeEmbed({ id, title, className = "" }) {
  return (
    <iframe
      className={`aspect-video w-full max-w-3xl rounded-xl border-0 shadow-lg ${className} border-1 border-royal-purple`}
      src={`https://www.youtube-nocookie.com/embed/${id}`}
      title={title}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowFullScreen
      loading="lazy"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}
