type YoutubeEmbedProps = {
  title: string;
  videoId: string;
};

export function YoutubeEmbed({ title, videoId }: YoutubeEmbedProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border-default bg-black/40 shadow-lg">
      <div className="relative w-full overflow-hidden bg-black" style={{ paddingTop: "177.7778%" }}>
        <iframe
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
          referrerPolicy="strict-origin-when-cross-origin"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
        />
      </div>
    </div>
  );
}
