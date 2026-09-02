"use client";

import Image from "next/image";

interface ImageCardProps {
  src: string;
  onRemove?: () => void;
}

export default function ImageCard({ src, onRemove }: ImageCardProps) {
  return (
    <div className="relative w-[9.5rem] h-[9.5rem] rounded-lg overflow-hidden bg-background shrink-0 group">
      <Image src={src} alt="" fill className="object-cover" />
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          x
        </button>
      )}
    </div>
  );
}
