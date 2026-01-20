"use client";

import React, { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { BsFillPlayCircleFill, BsPauseCircleFill } from "react-icons/bs";
import { ListMusic } from "lucide-react";
import { FaVolumeUp, FaVolumeMute } from "react-icons/fa";
import { Progress } from "@/components/ui/progress";

// ✅ FIX: dynamic import WITHOUT forcing type
const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

const clamp = (v: number) => Math.min(100, Math.max(0, v));

const Podcast = () => {
  // ✅ FIX: safe ref typing
  const playerRef = useRef<any>(null);

  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [hoverProgress, setHoverProgress] = useState<number | null>(null);

  const formatTime = (time: number) => {
    if (!time || isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const toggleSpeed = () => {
    setPlaybackRate((p) => (p === 1 ? 1.5 : p === 1.5 ? 2 : 1));
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!playerRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const percent = clamp(((e.clientX - rect.left) / rect.width) * 100);

    setProgress(percent);
    playerRef.current.seekTo(percent / 100, "fraction");
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = clamp(((e.clientX - rect.left) / rect.width) * 100);
    setHoverProgress(percent);
  };

  return (
    <div className="flex flex-col w-full items-start gap-8 px-4 lg:px-0">
      {/* Header */}
      <div className="flex flex-col items-center justify-center gap-8 w-full">
        <div className="flex items-center justify-between w-full">
          <div className="relative w-full">
            <h1 className="text-5xl text-[#0303031f] absolute bottom-3.5 font-black left-0">
              Podcast
            </h1>
            <div className="flex flex-row items-center space-x-1">
              <div className="w-2 h-5 bg-primary"></div>
              <h1 className="text-3xl font-medium">Podcast</h1>
            </div>
          </div>

          <Button
            variant="outline"
            className="inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-[9px] border border-black"
          >
            <span className="font-light text-xs">View more</span>
            <ListMusic className="text-xs" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row items-stretch justify-between w-full gap-6">
        {/* Featured */}
        <div className="flex flex-col w-64 rounded-xl overflow-visible">
          <Image
            src="/assets/podcast-1.png"
            alt="Featured Podcast"
            className="object-fill h-full w-full"
            quality={80}
            width={400}
            height={400}
          />
        </div>

        {/* Player */}
        <div className="flex flex-col w-full xl:w-[45%] justify-between gap-6">
          <div className="flex flex-col items-start gap-4">
            <Badge
              variant="outline"
              className="rounded-[30px] border-[#09c1bf] text-[#09c1bf]"
            >
              Listen now
            </Badge>

            <h2 className="font-bold text-2xl sm:text-3xl lg:text-[2rem]">
              DeFi Protocols – The Future of Finance?
            </h2>

            <p className="text-[#000000cc] text-base sm:text-lg">
              We dive deep into decentralized finance (DeFi), breaking down what
              it is, how it works, and why it&apos;s considered the future of
              finance.
            </p>
          </div>

          {/* Hidden Player */}
          <ReactPlayer
            ref={playerRef}
            playing={playing}
            muted={muted}
            playbackRate={playbackRate}
            width="0"
            height="0"
          />

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Button
              variant="secondary"
              className="p-0 [&_svg]:size-7"
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <BsPauseCircleFill /> : <BsFillPlayCircleFill />}
            </Button>

            <div className="flex-1 relative w-full">
              <div
                className="relative cursor-pointer group"
                onClick={handleProgressClick}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setHoverProgress(null)}
              >
                <Progress
                  value={progress}
                  className="h-1 bg-gray-300 [&>div]:bg-[#007fc1]"
                />

                <div
                  className="absolute top-1/2 h-2.5 w-2.5 rounded-full bg-[#007fc1]"
                  style={{
                    left: `${progress}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                />

                {hoverProgress !== null && (
                  <div
                    className="absolute top-1/2 h-3 w-3 rounded-full bg-white border-2 border-[#007fc1]"
                    style={{
                      left: `${hoverProgress}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                  />
                )}

                {hoverProgress !== null && (
                  <div
                    className="absolute bottom-full mb-2 px-2 py-1 text-xs bg-black text-white rounded"
                    style={{
                      left: `${hoverProgress}%`,
                      transform: "translateX(-50%)",
                    }}
                  >
                    {formatTime((hoverProgress / 100) * duration)}
                  </div>
                )}
              </div>
            </div>

            <div className="text-xs whitespace-nowrap">
              {formatTime((progress / 100) * duration)} /{" "}
              {formatTime(duration)}
            </div>

            <Button
              variant="secondary"
              className="p-0 [&_svg]:size-7"
              onClick={() => setMuted(!muted)}
            >
              {muted ? <FaVolumeMute /> : <FaVolumeUp />}
            </Button>

            <Button
              variant="outline"
              className="w-12 uppercase border-black"
              onClick={toggleSpeed}
            >
              {playbackRate}x
            </Button>
          </div>
        </div>

        {/* Episodes */}
        <div className="flex flex-col w-full xl:w-[28%] gap-6">
          {[1, 2].map((id) => (
            <Card
              key={id}
              className="flex items-center gap-4 border-0 shadow-none"
            >
              <CardContent className="flex items-center gap-4 p-0 w-full">
                <div className="relative w-[113px] aspect-square">
                <Image
                    src={`/assets/podcast-player-${id}.png`}
                    alt="Podcast thumbnail"
                    fill
                    className="object-cover rounded-lg"
                />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-base sm:text-lg">
                    Navigating Crypto Regulations in 2025
                  </h3>
                  <p className="text-sm text-[#000000cc]">
                    As governments worldwide start shaping crypto policies,
                  </p>
                  <span className="text-xs text-[#0000007a]">
                    Duration: 42 minutes
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Podcast;
