"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { Box, Typography, Paper, IconButton, Slider } from "@mui/material";
import { PlayArrow, Pause, SkipNext, SkipPrevious } from "@mui/icons-material";

interface Song {
  name: string;
  title: string;
  artist: string;
}

const songs: Song[] = [
  { name: "music1", title: "Shape of You", artist: "Ed Sheeran" },
  { name: "music2", title: "Channa Mere Ya", artist: "Arijith Singh" },
  { name: "music3", title: "Don’t Wanna Cry", artist: "The Weeknd" },
  {
    name: "music4",
    title: "Billie-Eilish-I-Love-You",
    artist: "Justin Bieber",
  },
  { name: "music5", title: "Inna-Not-My-Baby", artist: "Dua Lipa" },
  { name: "music6", title: "Shakira-Disney-Zoo", artist: "Miley Cyrus" },
  {
    name: "music7",
    title: "SolenaGomez-People-You-Know",
    artist: "Ed Sheeran",
  },
  {
    name: "music8",
    title: "Taylor-Swift-The-Fate-of-Ophelia",
    artist: "Imagine Dragons",
  },
  { name: "music9", title: "Welcome To The World", artist: "The Weeknd" },
  {
    name: "music10",
    title: "Ava Max - Christmas Without You",
    artist: "Glass Animals",
  },
];

export default function MusicPlayer() {
  const [songIndex, setSongIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);

  const audioRef = useRef<HTMLAudioElement>(null);

  const currentSong = songs[songIndex];

  // Mount detection
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Play / Pause & Update Source
  useEffect(() => {
    if (!mounted || !audioRef.current) return;

    audioRef.current.src = `/musics/${currentSong.name}.mp3`;

    if (isPlaying) {
      audioRef.current
        .play()
        .catch((err) => console.error("Playback failed:", err));
    } else {
      audioRef.current.pause();
    }
  }, [songIndex, isPlaying, mounted, currentSong.name]);

  // Update progress
  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setProgress(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  // Seek
  const handleSeek = (_: Event, value: number | number[]) => {
    if (audioRef.current) {
      audioRef.current.currentTime = value as number;
      setProgress(value as number);
    }
  };

  // Controls
  const togglePlay = useCallback(() => setIsPlaying((prev) => !prev), []);
  const nextSong = useCallback(
    () => setSongIndex((prev) => (prev + 1) % songs.length),
    []
  );
  const prevSong = useCallback(
    () => setSongIndex((prev) => (prev - 1 + songs.length) % songs.length),
    []
  );

  if (!mounted) return null;

  // Format time mm:ss
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/images/bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        overflow: "hidden",
      }}>
      <Paper
        sx={{
          width: { xs: "90%", sm: 400 },
          p: { xs: 3, sm: 5 },
          textAlign: "center",
          borderRadius: 5,
          backgroundColor: "rgba(30,30,30,0.85)",
          backdropFilter: "blur(12px)",
          border: "2px solid rgba(255,255,255,0.2)",
          boxShadow:
            "0 0 30px rgba(0,255,128,0.6), 0 0 60px rgba(0,255,128,0.4)",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "scale(1.02)",
            boxShadow:
              "0 0 50px rgba(0,255,128,0.8), 0 0 100px rgba(0,255,128,0.6)",
          },
        }}>
        <Typography
          variant="h5"
          sx={{
            fontWeight: 800,
            color: "#fff",
            mb: 1,
            textShadow: "1px 1px 5px #000",
          }}>
          {currentSong.title}
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            color: "#ddd",
            mb: 3,
            fontStyle: "italic",
            textShadow: "1px 1px 3px #000",
          }}>
          {currentSong.artist}
        </Typography>

        <Box
          sx={{
            width: 240,
            height: 240,
            mx: "auto",
            mb: 3,
            borderRadius: "50%",
            overflow: "hidden",
            border: "5px solid rgba(0,255,128,0.3)",
            boxShadow: "0px 15px 40px rgba(0,255,128,0.5)",
            animation: isPlaying ? "spin 15s linear infinite" : "none",
            transition: "all 0.5s ease",
            "&:hover": {
              transform: "scale(1.05)",
              boxShadow: "0px 20px 50px rgba(0,255,128,0.7)",
            },
          }}>
          <Image
            src={`/images/${currentSong.name}.jpg`}
            alt={currentSong.title}
            width={240}
            height={240}
            style={{ objectFit: "cover" }}
          />
        </Box>

        <audio
          ref={audioRef}
          onEnded={nextSong}
          onTimeUpdate={handleTimeUpdate}
          autoPlay={isPlaying}
          preload="auto"
        />

        {/* Controls */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: 2,
            mt: 2,
          }}>
          <IconButton
            onClick={prevSong}
            sx={{
              color: "#fff",
              "&:hover": { color: "#4ade80", transform: "scale(1.2)" },
              transition: "all 0.3s ease",
            }}>
            <SkipPrevious sx={{ fontSize: 50 }} />
          </IconButton>

          <IconButton
            onClick={togglePlay}
            sx={{
              width: 90,
              height: 90,
              bgcolor: "#4ade80",
              color: "#111",
              "&:hover": { bgcolor: "#22c55e", transform: "scale(1.1)" },
              transition: "all 0.3s ease",
            }}>
            {isPlaying ? (
              <Pause sx={{ fontSize: 50 }} />
            ) : (
              <PlayArrow sx={{ fontSize: 55 }} />
            )}
          </IconButton>

          <IconButton
            onClick={nextSong}
            sx={{
              color: "#fff",
              "&:hover": { color: "#4ade80", transform: "scale(1.2)" },
              transition: "all 0.3s ease",
            }}>
            <SkipNext sx={{ fontSize: 50 }} />
          </IconButton>
        </Box>

        {/* Progress Bar */}
        <Box sx={{ mt: 2, px: 2 }}>
          <Slider
            value={progress}
            min={0}
            max={duration || 100}
            onChange={handleSeek}
            sx={{
              color: "#4ade80",
              "& .MuiSlider-thumb": { width: 14, height: 14 },
            }}
          />
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              color: "#ccc",
              fontSize: 12,
            }}>
            <span>{formatTime(progress)}</span>
            <span>{formatTime(duration)}</span>
          </Box>
        </Box>

        <Typography
          variant="body2"
          sx={{ mt: 2, fontWeight: "bold", color: "#ccc" }}>
          {songIndex + 1} / {songs.length}
        </Typography>
      </Paper>

      <style jsx global>{`
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </Box>
  );
}
