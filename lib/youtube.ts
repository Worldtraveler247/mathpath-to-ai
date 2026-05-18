export const WHITELISTED_SOURCES = [
  "3Blue1Brown",
  "Khan Academy",
  "StatQuest",
  "MIT OCW",
  "Karpathy",
  "Professor Leonard",
  "Imperial Coursera",
  "DeepLearning.AI",
] as const;

export type VideoSource = (typeof WHITELISTED_SOURCES)[number];

export const SUPPLEMENTARY_SOURCES = [
  ...WHITELISTED_SOURCES,
  "Book",
  "Paper",
] as const;

export type SupplementarySource = (typeof SUPPLEMENTARY_SOURCES)[number];

const YOUTUBE_ID_RE =
  /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|v\/))([\w-]{11})/;

export function parseVideoId(url: string): string | null {
  const match = url.match(YOUTUBE_ID_RE);
  return match && match[1] ? match[1] : null;
}

export function youtubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}`;
}
