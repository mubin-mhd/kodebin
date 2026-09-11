type TikTokPlayerProps = {
  videoId: string;
  title?: string;
};

export function TikTokPlayer({
  videoId,
  title = "TikTok video",
}: TikTokPlayerProps) {
  const src =
    `https://www.tiktok.com/player/v1/${videoId}` +
    `?play_button=1` +
    `&description=0` +
    `&music_info=0` +
    `&fullscreen_button=0` +
    `&volume_control=0` +
    `&timestamp=0` +
    `&embed_type=video`;

  return (
    <div className="absolute z-40 aspect-[9/16] w-full overflow-hidden rounded-lg bg-black">
      <iframe
        src={src}
        title={title}
        className="absolute inset-0 h-full w-full"
        loading="lazy"
        allow="fullscreen"
        allowFullScreen
      />
    </div>
  );
}
