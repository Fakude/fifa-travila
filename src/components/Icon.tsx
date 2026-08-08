import type { SVGProps } from "react";

export type IconName = "home" | "ranking" | "stats" | "play" | "shield" | "clock" | "heart" | "star" | "back" | "user" | "check" | "history" | "globe" | "trophy";

interface IconProps extends SVGProps<SVGSVGElement> { name: IconName; size?: number; }

export function Icon({ name, size = 20, ...props }: IconProps) {
  const paths: Record<IconName, React.ReactNode> = {
    home: <><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10M9.5 20v-6h5v6"/></>,
    ranking: <><path d="M4 20v-7h4v7M10 20V6h4v14M16 20v-10h4v10"/><path d="M3 20h18"/></>,
    stats: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
    play: <path d="m9 7 8 5-8 5V7Z" fill="currentColor" stroke="none"/>,
    shield: <path d="M12 3 5 6v5c0 4.6 2.8 8 7 10 4.2-2 7-5.4 7-10V6l-7-3Z"/>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    heart: <path d="M20 8.7C20 14 12 19 12 19S4 14 4 8.7A4.2 4.2 0 0 1 11.4 6L12 7l.6-1A4.2 4.2 0 0 1 20 8.7Z"/>,
    star: <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z"/>,
    back: <><path d="m10 6-6 6 6 6"/><path d="M5 12h15"/></>,
    user: <><circle cx="12" cy="8" r="3.5"/><path d="M5 20c.7-4 3-6 7-6s6.3 2 7 6"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    history: <><path d="M4 12a8 8 0 1 0 2-5.3L4 9"/><path d="M4 4v5h5M12 8v5l3 2"/></>,
    globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></>,
    trophy: <><path d="M8 4h8v4c0 4-1.8 6.5-4 7.5C9.8 14.5 8 12 8 8V4Z"/><path d="M8 6H5c0 3 1 5 3.5 5M16 6h3c0 3-1 5-3.5 5M12 16v4M8.5 20h7"/></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>{paths[name]}</svg>;
}
