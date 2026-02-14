"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Mic, Square, Play, Sparkles } from 'lucide-react';

export default function ValentineEliteFinal() {
  const [isRecording, setIsRecording] = useState(false);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);

  useEffect(() => { setMounted(true); }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];
      mediaRecorder.current.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.current.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/ogg; codecs=opus' });
        setAudioURL(URL.createObjectURL(blob));
      };
      mediaRecorder.current.start();
      setIsRecording(true);
    } catch (err) { console.error("Mic access denied", err); }
  };

  const stopRecording = () => {
    mediaRecorder.current?.stop();
    setIsRecording(false);
    confetti({ 
      particleCount: 200, 
      spread: 90, 
      origin: { y: 0.7 }, 
      colors: ['#ff4d6d', '#ffffff', '#ffd700', '#ff0000'] 
    });
  };

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 bg-[#4a061a] overflow-hidden flex items-center justify-center p-4">
      
      {/* REFLECTIVE CUPID & HEART BACKGROUND PATTERN */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none animate-pulse"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 40c-3-6-11-6-14 0-3-6-11-6-14 0-3 5 0 11 6 15l8 8 8-8c6-4 9-10 6-15z' fill='%23ffffff'/%3E%3Ccircle cx='80' cy='20' r='2' fill='%23ffffff'/%3E%3Cpath d='M15 80l4-4-4-4M85 85l-4-4 4-4' stroke='%23ffffff' fill='none'/%3E%3C/svg%3E")`,
          backgroundSize: '150px 150px'
        }}
      />
      
      {/* MAGICAL VELVET GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#590d22] via-[#800f2f] to-[#ff4d6d] opacity-90 mix-blend-multiply" />

      <main className="relative z-10 w-full max-w-4xl flex flex-row items-center justify-between gap-6 bg-black/40 backdrop-blur-3xl p-6 md:p-10 rounded-[40px] border border-white/20 shadow-[0_20px_100px_rgba(0,0,0,0.7)]">
        
        {/* LEFT: BOLD WHITE CONTENT */}
        <div className="flex flex-col w-1/2 space-y-6">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black tracking-[0.4em] uppercase mb-4 shadow-xl">
              <Sparkles size={14} className="text-yellow-400" /> Elite Experience 2026
            </div>
            <h1 className="text-5xl md:text-7xl font-black italic tracking-tighter text-white leading-[0.8]">
              BUILDING A <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-white to-yellow-100">LIFE I LOVE.</span>
            </h1>
            <p className="text-white/60 text-[10px] font-bold tracking-[0.5em] uppercase mt-4">With people I value.</p>
          </motion.div>

          {/* ELITE RECORDER CARD */}
          <div className="bg-white/5 border border-white/10 p-4 md:p-6 rounded-[28px] flex items-center gap-4 md:gap-6 shadow-2xl backdrop-blur-md">
            {!audioURL ? (
              <button
                onClick={isRecording ? stopRecording : startRecording}
                className={`w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center transition-all shadow-2xl ${isRecording ? 'bg-red-500 animate-pulse text-white' : 'bg-white text-[#800f2f] hover:scale-110 active:scale-95'}`}
              >
                {isRecording ? <Square size={20} fill="white" /> : <Mic size={24} />}
              </button>
            ) : (
              <button 
                onClick={() => new Audio(audioURL).play()}
                className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white text-[#800f2f] flex items-center justify-center hover:scale-110 shadow-2xl"
              >
                <Play size={20} fill="currentColor" />
              </button>
            )}
            <div className="flex flex-col">
              <p className="text-white font-black text-lg md:text-xl tracking-tight leading-none">{isRecording ? "Listening..." : audioURL ? "Ready to Share" : "Voice Greeting"}</p>
              <p className="text-white/50 text-[10px] font-bold uppercase mt-2 tracking-widest leading-none">Share your heart</p>
              {audioURL && <button onClick={() => setAudioURL(null)} className="text-yellow-400 text-[10px] font-black underline mt-2 text-left hover:text-white transition-colors">Start Over</button>}
            </div>
          </div>
        </div>

        {/* RIGHT: PHOTO GRID (ROCK SOLID VALENTINE ASSETS) */}
        <div className="w-1/2 grid grid-cols-2 gap-3 md:gap-4">
          {[
            "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=400&q=80", 
            "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=400&q=80", 
            "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=400&q=80", 
            "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&w=400&q=80"
          ].map((url, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              className="aspect-square rounded-[24px] md:rounded-[30px] overflow-hidden border-2 border-white/30 shadow-2xl relative"
            >
              <img src={url} className="w-full h-full object-cover" alt="Valentine asset" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </motion.div>
          ))}
        </div>
      </main>

      {/* FLOATING DECOR */}
      <Heart className="absolute bottom-6 right-6 text-white/10 animate-pulse" size={140} />
    </div>
  );
}