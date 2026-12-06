"use client";

import { useEffect, useRef, useState } from "react";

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
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [videoSrc, setVideoSrc] = useState<string | null>(src);
  const [isLooping, setIsLooping] = useState(true);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [videoSrc]);

  const loadFile = (file: File) => {
    if (file && (file.type.startsWith("video/") || file.name.endsWith(".mp4") || file.name.endsWith(".mov"))) {
      const url = URL.createObjectURL(file);
      setVideoSrc(url);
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
          aria-label={alt}
          autoPlay
          muted
          controls
          playsInline
          loop={isLooping}
          preload="auto"
          onPlay={() => {
            const a = audioRef.current;
            const v = videoRef.current;
            if (a && v && !v.muted) {
              a.volume = v.volume;
              a.play().catch(() => {});
            }
          }}
          onPause={() => {
            audioRef.current?.pause();
          }}
          onVolumeChange={() => {
            const a = audioRef.current;
            const v = videoRef.current;
            if (!a || !v) return;
            a.muted = v.muted;
            a.volume = v.volume;
            if (!v.muted && !v.paused) {
              a.play().catch(() => {});
            } else if (v.muted) {
              a.pause();
            }
          }}
          className="h-full w-full object-cover"
        />
        <audio ref={audioRef} src="/audio/hero-theme.mp3" loop preload="auto" />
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
