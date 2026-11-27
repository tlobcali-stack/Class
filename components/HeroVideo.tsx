"use client";

import { useRef, useState } from "react";
import Image from "next/image";

interface HeroVideoProps {
  src?: string;
  posterSrc?: string;
  alt?: string;
  className?: string;
}

export default function HeroVideo({
  src = "/videos/hero.mp4",
  posterSrc = "/images/nataraja-hero.jpg",
  alt = "The Legends of Bollywood Dance Video",
  className = "",
}: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [videoSrc, setVideoSrc] = useState<string | null>(src);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isLooping, setIsLooping] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  const handlePlayClick = () => {
    if (videoRef.current) {
      videoRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasStarted(true);
        })
        .catch(() => {
          if (videoRef.current) {
            videoRef.current.muted = true;
            videoRef.current.play();
            setIsPlaying(true);
            setHasStarted(true);
          }
        });
    }
  };

  const loadFile = (file: File) => {
    if (file && (file.type.startsWith("video/") || file.name.endsWith(".mp4") || file.name.endsWith(".mov"))) {
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
      setHasStarted(true);
      setIsPlaying(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.play().catch(() => {
            if (videoRef.current) {
              videoRef.current.muted = true;
              videoRef.current.play();
            }
          });
        }
      }, 100);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) loadFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) loadFile(file);
  };

  return (
    <div className={`relative mx-auto w-full ${className || "max-w-5xl"}`}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative aspect-video w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-[#3d3221] ${
          isDragging ? "border-marigold scale-[1.01]" : ""
        } bg-[#07070a] shadow-xl transition-all`}
      >
        {/* Native HTML5 MP4 Video */}
        <video
          ref={videoRef}
          src={videoSrc || undefined}
          poster={posterSrc}
          controls={hasStarted}
          playsInline
          loop={isLooping}
          preload="metadata"
          className="h-full w-full object-cover"
          onPlay={() => {
            setIsPlaying(true);
            setHasStarted(true);
          }}
          onPause={() => setIsPlaying(false)}
        />

        {/* Initial Click-to-Play Poster Overlay */}
        {!hasStarted && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-[2px] transition-all">
            {/* Background Cover Image */}
            <Image
              src={posterSrc}
              alt={alt}
              fill
              priority
              className="object-cover object-center brightness-[0.7]"
              sizes="(min-width: 1280px) 1120px, 92vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/55" />

            {/* Glowing Golden Play Button */}
            <div className="relative z-10 flex flex-col items-center px-4 text-center">
              <span className="chip border-marigold bg-marigold/20 text-marigold backdrop-blur-md">
                ✦ Official Dance Showreel
              </span>

              <button
                type="button"
                onClick={handlePlayClick}
                className="group/btn mt-5 flex h-20 w-20 items-center justify-center rounded-full border-2 border-marigold bg-marigold text-plum shadow-[0_0_35px_rgba(245,168,0,0.6)] transition-all hover:scale-110 hover:shadow-[0_0_55px_rgba(245,168,0,0.9)] active:scale-95 sm:h-24 sm:w-24"
                aria-label="Play dance showreel"
              >
                <svg
                  className="ml-1.5 h-10 w-10 fill-current text-[#0c0c11] transition-transform group-hover/btn:scale-110 sm:h-12 sm:w-12"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </button>

              <p className="display mt-4 text-2xl text-cream drop-shadow sm:text-3xl">
                Watch the Performance Reel
              </p>
              <p className="mt-1 text-sm font-medium text-cream/80 sm:text-base">
                Click anywhere to start video playback
              </p>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-4 rounded-full border border-marigold/40 bg-black/60 px-4 py-1.5 text-xs font-bold text-marigold backdrop-blur-md transition-colors hover:bg-marigold hover:text-[#0c0c11]"
              >
                Change / Choose Another Video
              </button>
            </div>
          </div>
        )}

        {/* Video active controls bar (top overlay) */}
        {hasStarted && (
          <div className="absolute right-3 top-3 z-20 flex gap-2">
            <button
              type="button"
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.loop = !isLooping;
                  setIsLooping(!isLooping);
                }
              }}
              className="rounded-full border border-white/20 bg-black/75 px-3 py-1 text-xs font-bold text-cream backdrop-blur-md hover:bg-black"
            >
              {isLooping ? "Loop: On" : "Loop: Off"}
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="rounded-full border border-marigold/40 bg-black/75 px-3 py-1 text-xs font-bold text-marigold backdrop-blur-md hover:bg-black"
            >
              Change MP4
            </button>
          </div>
        )}
      </div>

      {/* Hidden file selector for changing video */}
      <input
        ref={fileInputRef}
        type="file"
        accept="video/mp4,video/quicktime,video/webm"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
}
