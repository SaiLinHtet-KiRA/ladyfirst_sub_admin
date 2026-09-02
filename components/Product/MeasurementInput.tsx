"use client";

interface MeasurementInputProps {
  id: string;
  label: string;
  type: "number" | "text";
  value: string;
  onChange: (value: string) => void;
}

export default function MeasurementInput({
  id,
  label,
  type,
  value,
  onChange,
}: MeasurementInputProps) {
  const inputType = type === "number" ? "number" : "text";

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        type={inputType}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary/30"
      />
    </div>
  );
}