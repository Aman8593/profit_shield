import videos from "@/content/videos.json";
import { getMetadata } from "@/lib/seo";
import type { VideoContent } from "@/types/content";

const videoItems = videos as VideoContent[];

export const metadata = getMetadata("Education Videos","Educational videos from Profit Shield.","/videos");

export default function VideosPage() {
  return (
    <div>
      <section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">Videos</span><h1>Learn through educational videos</h1><p>Approved institute videos will be published here.</p></div></section>
      <section className="section"><div className="container">{videoItems.length === 0 ? <div className="empty-state"><h2>Videos coming soon</h2><p>No verified education videos have been configured yet.</p></div> : <div className="video-grid">{videoItems.map((video) => <article key={video.url}><iframe src={video.url} title={video.title} loading="lazy" allowFullScreen/></article>)}</div>}</div></section>
    </div>
  );
}
