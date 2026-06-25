import React from "react";
import { X, PlayCircle, Loader2 } from "lucide-react";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  accentColor: string;
}

export default function VideoModal({ isOpen, onClose, accentColor }: VideoModalProps) {
  if (!isOpen) return null;

  return (
    <div data-lenis-prevent className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fade-in">
      <div className="relative w-full max-w-4xl rounded-2xl border border-white/10 bg-black overflow-hidden box-shadow-xl">
        {/* Header bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-zinc-950">
          <div className="flex items-center gap-2">
            <PlayCircle className="animate-pulse" style={{ color: accentColor }} size={18} />
            <span className="font-mono text-xs text-white/50 tracking-widest uppercase">
              CHROME WORKS — CNC CNC MACHINING PORTFOLIO
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-white/60 hover:text-white hover:rotate-90 transition-all duration-300 p-1"
          >
            <X size={20} />
          </button>
        </div>

        {/* Video Frame */}
        <div className="relative aspect-video bg-zinc-950 flex items-center justify-center">
          {/* Lazy-loaded high-fidelity video representation */}
          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/n43mY18gYI8?autoplay=1&mute=1"
            title="Twin Cycles Build Process"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Detailed tech specs in video footer */}
        <div className="px-6 py-4 border-t border-white/5 bg-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono select-none">
          <div className="text-white/40 uppercase tracking-widest">
            Recorded at 4K Ultra HD / 120 FPS / Twin Cycles Laboratory
          </div>
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full animate-ping bg-emerald-500" />
            <span className="text-white/70">SYNC STREAM OK</span>
          </div>
        </div>
      </div>
    </div>
  );
}
