const paths = {
  previous: "m14 6-6 6 6 6",
  next: "m10 6 6 6-6 6",
  play: "m9 5 11 7-11 7V5Z",
  pause: "M9 5v14M15 5v14",
  reset: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
  file: "M14 3H6v18h12V7l-4-4Zm0 0v5h4M9 12h6m-6 4h6",
  arrow: "M5 12h14m-5-5 5 5-5 5",
  check: "m5 12 4 4L19 6",
  flag: "M12 8v5m0 3h.01M12 3 2 21h20L12 3Z",
  lock: "M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5V10Zm7 4v3",
  close: "m6 6 12 12M6 18 18 6",
} as const;
export function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]} /></svg>;
}
