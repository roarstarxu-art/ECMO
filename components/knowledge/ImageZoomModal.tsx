"use client";

import Image from "next/image";
import { X } from "lucide-react";

interface ImageZoomModalProps {
  alt: string;
  src: string;
  onClose: () => void;
}

export function ImageZoomModal({ alt, src, onClose }: ImageZoomModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/72 p-4 backdrop-blur-sm" role="dialog" aria-modal="true">
      <button type="button" aria-label="关闭大图" className="absolute inset-0 cursor-zoom-out" onClick={onClose} />
      <div className="relative z-10 max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-[1.5rem] border border-blue-100 bg-white p-3 shadow-[0_24px_80px_rgba(15,46,106,0.32)]">
        <button
          type="button"
          aria-label="关闭大图"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue-900 shadow-lg transition hover:bg-blue-50"
        >
          <X className="h-5 w-5" />
        </button>
        <Image src={src} alt={alt} width={1600} height={1100} className="max-h-[86vh] w-full rounded-[1rem] object-contain" />
      </div>
    </div>
  );
}
