"use client";

interface SectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function Section({ title, children, className }: SectionProps) {
  return (
    <div className="space-y-3 p-4 rounded-lg border border-border bg-card">
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <div className={className}>{children}</div>
    </div>
  );
}