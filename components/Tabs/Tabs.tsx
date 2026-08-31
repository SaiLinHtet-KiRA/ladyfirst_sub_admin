"use client";
import SvgComponent from "@/interface/SvgComponents";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";

type props = {
  name: string;
  Icon: SvgComponent;
  path: string;
};

export default function Tabs({ name, Icon, path }: props) {
  const Path = usePathname();
  const isActive = Path.slice(1) === path;

  return (
    <Link
      href={path}
      className={`relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors z-10 ${
        isActive
          ? "text-foreground"
          : "text-muted hover:text-foreground hover:bg-card"
      }`}
    >
      {isActive && (
        <motion.span
          layout
          layoutId="activebar"
          className="absolute inset-0 rounded-lg bg-primary/10 border border-primary/20 -z-10"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
        />
      )}
      <Icon
        className={`icon ${isActive ? "text-primary" : "text-muted"}`}
      />
      <span>{name}</span>
    </Link>
  );
}
