"use client";

import { useState } from "react";
import gallery from "@/content/gallery.json";
import { X } from "lucide-react";
import type { GalleryContent } from "@/types/content";

const galleryItems = gallery as GalleryContent[];

export default function GalleryPage() {
  const [selected,setSelected] = useState<GalleryContent | null>(null);
  return (
    <div>
      <section className="page-hero"><div className="container"><span className="eyebrow eyebrow-light">Gallery</span><h1>Inside Profit Shield</h1><p>Institute photographs and approved learning moments will appear here.</p></div></section>
      <section className="section"><div className="container">{galleryItems.length === 0 ? <div className="empty-state"><h2>Gallery coming soon</h2><p>Profit Shield has not supplied approved institute photographs yet.</p></div> : <div className="gallery-grid">{galleryItems.map((item) => <button type="button" key={item.src} onClick={() => setSelected(item)}><img src={item.src} alt={item.alt} loading="lazy"/></button>)}</div>}</div></section>
      {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image"><button type="button" aria-label="Close" onClick={() => setSelected(null)}><X/></button><img src={selected.src} alt={selected.alt}/><p>{selected.caption}</p></div>}
    </div>
  );
}
