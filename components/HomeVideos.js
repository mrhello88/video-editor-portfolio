"use client";

import { useState } from "react";
import Image from "next/image";
import { IoPlay, IoClose } from "react-icons/io5";
import { homeVideos } from "@/lib/content";

export default function HomeVideos() {
  const [activeVideo, setActiveVideo] = useState(null);
  const featured = homeVideos[0];
  const moreVideos = homeVideos.slice(1);

  return (
    <section className="home-videos">
      <div className="home-videos-header">
        <h3 className="h3">Featured Videos</h3>
        <p>
          Watch how we craft stories that capture attention, boost retention,
          and help brands grow across digital platforms.
        </p>
      </div>

      <button
        type="button"
        className="home-video-featured"
        onClick={() => setActiveVideo(featured)}
      >
        <Image
          src={featured.poster}
          alt={featured.title}
          width={1200}
          height={675}
          className="home-video-poster"
        />
        <div className="home-video-overlay">
          <span className="home-video-play">
            <IoPlay />
          </span>
          <div className="home-video-meta">
            <p className="home-video-tag">{featured.category}</p>
            <h4 className="h4">{featured.title}</h4>
            <p>{featured.description}</p>
          </div>
        </div>
      </button>

      <ul className="home-video-grid">
        {moreVideos.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              className="home-video-card"
              onClick={() => setActiveVideo(video)}
            >
              <figure className="home-video-card-media">
                <Image
                  src={video.poster}
                  alt={video.title}
                  width={600}
                  height={340}
                  className="home-video-poster"
                />
                <span className="home-video-play home-video-play-sm">
                  <IoPlay />
                </span>
              </figure>
              <div className="home-video-card-body">
                <p className="home-video-tag">{video.category}</p>
                <h4 className="h4">{video.title}</h4>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {activeVideo && (
        <div className="home-video-modal" role="dialog" aria-modal="true">
          <div
            className="home-video-modal-overlay"
            onClick={() => setActiveVideo(null)}
          />
          <div className="home-video-modal-content">
            <button
              type="button"
              className="home-video-modal-close"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <IoClose />
            </button>
            <div className="home-video-player">
              {activeVideo.youtubeId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  key={activeVideo.id}
                  controls
                  autoPlay
                  playsInline
                  poster={activeVideo.poster}
                >
                  <source src={activeVideo.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
            <div className="home-video-modal-info">
              <p className="home-video-tag">{activeVideo.category}</p>
              <h4 className="h4">{activeVideo.title}</h4>
              <p>{activeVideo.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
