// ไอคอน SVG ทั้งหมดของเว็บ (ไม่ใช้ emoji)
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (d: React.ReactNode, p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {d}
  </svg>
);

export const IconHome = (p: P) => base(<><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></>, p);
export const IconBook = (p: P) => base(<><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" /></>, p);
export const IconUsers = (p: P) => base(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8" /><path d="M18 14.5a6.5 6.5 0 0 1 3.5 5.5" /></>, p);
export const IconTrophy = (p: P) => base(<><path d="M8 4h8v5a4 4 0 0 1-8 0z" /><path d="M8 6H4.5a3 3 0 0 0 3.6 4.2M16 6h3.5a3 3 0 0 1-3.6 4.2" /><path d="M12 13v4M8.5 21h7M9.5 17h5v4h-5z" /></>, p);
export const IconPlay = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path d="M7 4.6v14.8a1 1 0 0 0 1.5.86l12.3-7.4a1 1 0 0 0 0-1.72L8.5 3.74A1 1 0 0 0 7 4.6z" fill="currentColor" /></svg>
);
export const IconCheck = (p: P) => base(<path d="m5 12.5 4.5 4.5L19 7.5" strokeWidth={2.6} />, p);
export const IconCheckCircle = (p: P) => base(<><circle cx="12" cy="12" r="9" /><path d="m8 12.3 2.8 2.8L16.2 9.6" /></>, p);
export const IconChevronRight = (p: P) => base(<path d="m9 5 7 7-7 7" />, p);
export const IconChevronLeft = (p: P) => base(<path d="m15 5-7 7 7 7" />, p);
export const IconChevronDown = (p: P) => base(<path d="m5 9 7 7 7-7" />, p);
export const IconExternal = (p: P) => base(<><path d="M14 4h6v6" /><path d="M20 4 11 13" /><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>, p);
export const IconSun = (p: P) => base(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>, p);
export const IconMoon = (p: P) => base(<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" />, p);
export const IconCode = (p: P) => base(<><path d="m8 8-4 4 4 4M16 8l4 4-4 4" /><path d="m13.5 5-3 14" /></>, p);
export const IconVideo = (p: P) => base(<><rect x="2.5" y="5" width="19" height="14" rx="3" /><path d="m10 9.2 5 2.8-5 2.8z" fill="currentColor" /></>, p);
export const IconLink = (p: P) => base(<><path d="M10 14a4 4 0 0 0 5.7 0l3.6-3.6a4 4 0 0 0-5.7-5.7L12 6.3" /><path d="M14 10a4 4 0 0 0-5.7 0l-3.6 3.6a4 4 0 0 0 5.7 5.7l1.6-1.6" /></>, p);
export const IconAlert = (p: P) => base(<><circle cx="12" cy="12" r="9" /><path d="M12 7.5v5.5M12 16.5v.01" /></>, p);
export const IconUpload = (p: P) => base(<><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" /><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4" /></>, p);
export const IconGlobe = (p: P) => base(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3.8 6 3.8 9S15 18 12 21c-3-3-3.8-6-3.8-9S9 6 12 3z" /></>, p);
export const IconSearch = (p: P) => base(<><circle cx="11" cy="11" r="7" /><path d="m20.5 20.5-4.5-4.5" /></>, p);
export const IconUser = (p: P) => base(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>, p);
export const IconLogout = (p: P) => base(<><path d="M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h5" /><path d="M9.5 12H20M16 8l4 4-4 4" /></>, p);
export const IconSpinner = (p: P) => base(<path d="M12 3a9 9 0 1 0 9 9" />, { ...p, className: `spin ${p.className ?? ""}` });
