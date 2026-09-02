"use client";

interface SizeSelectorProps {
  value: string[];
  onChange: (value: string[]) => void;
  name?: string;
}

const sizeOptions = ["S", "M", "L", "XL", "XLL", "Custom"] as const;

export default function SizeSelector({ value, onChange, name = "size" }: SizeSelectorProps) {
  const selectedSize = value[0] ?? "";

  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-foreground">Size</label>
      <div className="flex flex-wrap gap-2">
        {sizeOptions.map((size) => {
          const isSelected = selectedSize === size;
          return (
            <label
              key={size}
              className={`flex items-center justify-center px-4 py-2.5 rounded-lg border text-sm font-medium cursor-pointer transition-colors focus-within:border-primary focus-within:ring-1 focus-within:ring-primary/30 ${
                isSelected
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground border-border hover:bg-accent hover:border-primary/50"
              }`}
            >
              <input
                type="radio"
                name={name}
                value={size}
                checked={isSelected}
                onChange={() => onChange([size])}
                className="sr-only"
              />
              <span className="text-center">{size}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}