const paths = {
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M5 5l14 14M19 5 5 19",
  left: "M15 5l-7 7 7 7",
  right: "M9 5l7 7-7 7",
  down: "M5 9l7 7 7-7",
  plus: "M12 5v14M5 12h14",
  chat: "M4 5h16v11H9l-5 4V5Z",
  mail: "M3 7l9-4 9 4v13H3V7Zm0 1 9 6 9-6",
  leaf: "M5 19C5 10 11 5 20 4c0 10-5 15-12 15H5Zm0 0 8-8",
  heat: "M4 7h16v12H4V7Zm12 0v12M7 11c1-1 2 1 3 0s2 1 3 0M7 15c1-1 2 1 3 0s2 1 3 0",
  cold: "M12 3v18M4 7.5l16 9M20 7.5l-16 9M9 4l3 2 3-2M9 20l3-2 3 2",
  drop: "M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z",
  cane: "M8 21V5M8 9h3M8 15h3M14 21V8M14 12h3M14 17h3M8 8C6 5 4 5 3 6M14 8c1-4 4-5 6-4",
  instagram: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm4 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm5.5-1.5h.01",
  linkedin: "M4 4h16v16H4V4Zm4 7v5M8 8h.01M12 16v-5m0 2a2 2 0 0 1 4 0v3",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  tag: "M4 4h8l8 8-8 8-8-8V4Zm4 4h.01",
  shield: "M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6l-8-3Zm-3.500 9 2.500 2.500 4.500-5",
  pin: "M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Zm0-13.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Z",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z",
  zoom: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 4.5 4.5M11 8v6M8 11h6",
  box: "M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Zm-9 4.5 9 4.5 9-4.5M12 12v9",
};

export function Icon({ name, size = 22, className }: { name: keyof typeof paths; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={paths[name]} />
    </svg>
  );
}
