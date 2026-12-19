import type { ReactNode, SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function LineIcon({ size = 20, children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

function SolidIcon({ size = 20, children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export const ArrowUpRight = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </LineIcon>
);

export const ArrowRight = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M4 12h16m-6-6 6 6-6 6" />
  </LineIcon>
);

export const ArrowLeft = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M20 12H4m6-6-6 6 6 6" />
  </LineIcon>
);

export const ArrowDown = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M12 4v16m-6-6 6 6 6-6" />
  </LineIcon>
);

export const ChevronDown = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="m6 9 6 6 6-6" />
  </LineIcon>
);

export const SearchIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m16.5 16.5 4.5 4.5" />
  </LineIcon>
);

export const MenuIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </LineIcon>
);

export const CloseIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </LineIcon>
);

export const CheckIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </LineIcon>
);

export const PhoneIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M6.2 3.5h2.6l1.4 4-2 1.4a12.5 12.5 0 0 0 6.9 6.9l1.4-2 4 1.4v2.6a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.2 5.7a2 2 0 0 1 2-2.2Z" />
  </LineIcon>
);

export const MailIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="m3.8 7.2 8.2 5.6 8.2-5.6" />
  </LineIcon>
);

export const MapPinIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </LineIcon>
);

export const StarIcon = (p: IconProps) => (
  <SolidIcon {...p}>
    <path d="m12 2.6 2.86 5.8 6.4.93-4.63 4.51 1.09 6.37L12 17.2l-5.72 3.01 1.09-6.37L2.74 9.33l6.4-.93L12 2.6Z" />
  </SolidIcon>
);

export const QuoteIcon = (p: IconProps) => (
  <SolidIcon {...p}>
    <path d="M3.5 19v-6.8C3.5 8 6 5.3 9.8 4l.8 1.8C8.4 6.8 7.2 8.3 7 10.5h2.8V19H3.5Zm9.7 0v-6.8c0-4.2 2.5-6.9 6.3-8.2l.8 1.8c-2.2 1-3.4 2.5-3.6 4.7h2.8V19h-6.3Z" />
  </SolidIcon>
);

export const SparkleIcon = (p: IconProps) => (
  <SolidIcon {...p}>
    <path d="M12 2.5c.6 5.2 2.8 7.4 8 8-5.2.6-7.4 2.8-8 8-.6-5.2-2.8-7.4-8-8 5.2-.6 7.4-2.8 8-8Z" />
  </SolidIcon>
);

export const AwardIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <circle cx="12" cy="8" r="4.5" />
    <path d="m8.5 11.5-1.3 8L12 17l4.8 2.5-1.3-8M10 8l1.4 1.4L14 6.8" />
  </LineIcon>
);

export const ProjectsStatIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <rect x="4" y="4" width="7" height="16" rx="1" />
    <rect x="13" y="8" width="7" height="12" rx="1" />
    <path d="M7.5 8v.01M7.5 12v.01M7.5 16v.01M16.5 12v.01M16.5 16v.01" />
  </LineIcon>
);

export const CompassIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.5 8.5-2 5.2-5.2 2 2-5.2 5.2-2Z" />
  </LineIcon>
);

/* Feature icons */

export const ClientFirstIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M12 20s-7-4.3-7-9.5A4 4 0 0 1 12 7.7 4 4 0 0 1 19 10.5C19 15.7 12 20 12 20Z" />
    <path d="M12 11.5v3m-1.5-1.5h3" />
  </LineIcon>
);

export const TimelessIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M7 3h10l4 6-9 12L3 9l4-6Z" />
    <path d="m7 3 5 6 5-6M3 9h18m-9 0v12" />
  </LineIcon>
);

export const BetterLivingIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="m3 11 9-7 9 7M5.5 9.5V20h13V9.5" />
    <path d="M9.5 20v-5.5h5V20M12 7.5v.01" />
  </LineIcon>
);

/* Service icons */

export const ResidentialIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10" />
    <path d="M9.5 20v-6h5v6M17 5.5v2" />
  </LineIcon>
);

export const InteriorIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3" />
    <path d="M6 11a2 2 0 0 0-2 2v4h16v-4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1H8v-1a2 2 0 0 0-2-2Zm-1 6v3m14-3v3" />
  </LineIcon>
);

export const HomesIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M3 21V11l5-4 5 4v10M13 21V8l4-3 4 3v13M2 21h20" />
    <path d="M6 14h4v4H6zM16 11h2m-2 3.5h2m-2 3.5h2" />
  </LineIcon>
);

export const CommercialIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M2.5 21h19" />
    <path d="M8 8h1m3 0h1M8 12h1m3 0h1M8 16h1m3 0h1M8.5 21v-2.5h2.5V21" />
  </LineIcon>
);

export const IndustrialIcon = (p: IconProps) => (
  <LineIcon {...p}>
    <path d="M3 21V10l6 3V10l6 3V7h5a1 1 0 0 1 1 1v13M2 21h20" />
    <path d="M7 17h2m4 0h2m4 0h.01" />
  </LineIcon>
);

/* Social icons */

export const InstagramIcon = (p: IconProps) => (
  <SolidIcon {...p}>
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85 0 3.2-.01 3.58-.07 4.85-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07-3.2 0-3.58-.01-4.85-.07-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12c0-3.2.01-3.58.07-4.85.15-3.23 1.66-4.77 4.92-4.92C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95C23.73 2.7 21.31.27 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z" />
  </SolidIcon>
);

export const FacebookIcon = (p: IconProps) => (
  <SolidIcon {...p}>
    <path d="M24 12.07C24 5.44 18.63.07 12 .07S0 5.44 0 12.07c0 5.99 4.39 10.96 10.13 11.86v-8.39H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.39C19.61 23.03 24 18.06 24 12.07Z" />
  </SolidIcon>
);

export const LinkedInIcon = (p: IconProps) => (
  <SolidIcon {...p}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
  </SolidIcon>
);

export const PinterestIcon = (p: IconProps) => (
  <SolidIcon {...p}>
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.08 3.16 9.43 7.63 11.17-.1-.95-.2-2.4.04-3.44.22-.94 1.4-5.96 1.4-5.96s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.03 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-1 3.99-.28 1.2.6 2.17 1.78 2.17 2.13 0 3.77-2.25 3.77-5.49 0-2.87-2.06-4.88-5.01-4.88-3.41 0-5.42 2.56-5.42 5.21 0 1.03.4 2.14.9 2.74.1.12.11.22.08.34-.09.38-.29 1.2-.33 1.37-.05.22-.17.27-.4.16-1.5-.69-2.44-2.88-2.44-4.64 0-3.78 2.75-7.25 7.92-7.25 4.16 0 7.39 2.97 7.39 6.92 0 4.14-2.6 7.46-6.23 7.46-1.21 0-2.35-.63-2.76-1.38l-.75 2.85c-.27 1.05-1 2.35-1.5 3.15C9.57 23.81 10.76 24 12 24c6.63 0 12-5.37 12-12S18.63 0 12 0Z" />
  </SolidIcon>
);

/* Brand monogram */

export const LogoMark = ({ size = 38, ...props }: IconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <path d="M7 32.5 20 7l13 25.5" />
    <path d="M12.6 24.2h14.8" />
    <path d="M20 7v25.5" opacity=".45" />
  </svg>
);
