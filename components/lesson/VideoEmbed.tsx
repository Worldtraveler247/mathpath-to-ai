import { Film } from "lucide-react";
import {
  parseVideoId,
  youtubeEmbedUrl,
  type VideoSource,
} from "@/lib/youtube";

interface Props {
  url: string | null;
  source: VideoSource;
  title?: string;
}

export function VideoEmbed({ url, source, title }: Props) {
  if (!url) {
    return (
      <div className="my-6 rounded-lg border border-dashed border-border bg-muted/30 p-8 text-center">
        <Film className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
        <p className="text-sm font-medium">Video pending</p>
        <p className="mt-1 text-xs text-muted-foreground">
          A vetted video from {source} is being sourced. Meanwhile, see the
          supplementary resources below.
        </p>
      </div>
    );
  }

  const videoId = parseVideoId(url);
  if (!videoId) {
    return (
      <div className="my-6 rounded-lg border border-destructive/40 bg-destructive/10 p-4 text-sm">
        Invalid YouTube URL provided for this lesson.
      </div>
    );
  }

  return (
    <div className="my-6">
      <div className="mb-2 text-xs text-muted-foreground">
        Video by {source}
      </div>
      <div className="overflow-hidden rounded-lg border border-border">
        <iframe
          src={youtubeEmbedUrl(videoId)}
          title={title ?? `Video by ${source}`}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="aspect-video w-full"
        />
      </div>
    </div>
  );
}
