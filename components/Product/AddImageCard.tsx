"use client";

import { useRef } from "react";

interface AddImageCardProps {
  onAdd: (files: FileList) => void;
}

export default function AddImageCard({ onAdd }: AddImageCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            onAdd(e.target.files);
            e.target.value = "";
          }
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="w-[9.5rem] h-[9.5rem] rounded-lg border-2 border-dashed border-border bg-background shrink-0 flex items-center justify-center text-muted hover:border-primary hover:text-primary transition-colors"
      >
        +
      </button>
    </>
  );
}
