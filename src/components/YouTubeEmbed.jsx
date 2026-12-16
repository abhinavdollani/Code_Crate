import { youtubeEmbedUrl } from "@/lib/projects";

export default function YouTubeEmbed({ url, title }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border bg-navy-950 shadow-card">
      <iframe
        className="h-full w-full"
        src={youtubeEmbedUrl(url)}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
