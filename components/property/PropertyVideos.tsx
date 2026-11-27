"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { getYouTubeVideoId } from "@/lib/videoUrl";

function YouTubeVideo({ video, title, index }: { video: string; title: string; index: number }) {
  const [playing, setPlaying] = useState(false);
  const id = getYouTubeVideoId(video);
  if (!id) return null;
  return <div className="relative aspect-video overflow-hidden bg-ink">
    {playing ? <iframe
      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1`}
      title={`${title} video ${index + 1}`}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
      className="absolute inset-0 h-full w-full border-0"
    /> : <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title} video ${index + 1}`}
      className="group absolute inset-0 grid h-full w-full place-items-center bg-ink text-white"
    >
      {/* YouTube's thumbnail service supplies the preview without loading the player. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg`} alt={`${title} video thumbnail`} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-90 transition group-hover:opacity-75" />
      <span className="relative grid h-16 w-16 place-items-center rounded-full bg-white text-ink shadow-lg transition group-hover:scale-110"><Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" /></span>
    </button>}
  </div>;
}

export const PropertyVideos = ({ videos, title }: { videos: string[]; title: string }) => {
  // Social links are represented by a prominent gallery play button. Only
  // direct video files belong in a native HTML video player.
  const playableVideos = videos.filter((video) => !/^https?:\/\/(?:www\.)?instagram\.com\//i.test(video));
  if (!playableVideos.length) return null;
  return (
    <section aria-labelledby="property-videos" className="mt-6">
      <div className="mb-3 flex items-center gap-2"><Play className="h-4 w-4 text-clay" /><h2 id="property-videos" className="font-display text-2xl">Property videos</h2></div>
      <div className="grid gap-4 lg:grid-cols-2">
        {playableVideos.map((video, index) => <div key={`${video}-${index}`} className="overflow-hidden rounded-2xl border border-line bg-ink">
          {getYouTubeVideoId(video) ? <YouTubeVideo video={video} title={title} index={index} /> : <video controls preload="metadata" className="aspect-video w-full" aria-label={`${title} video ${index + 1}`}><source src={video} />Your browser does not support this video.</video>}
        </div>)}
      </div>
    </section>
  );
};
