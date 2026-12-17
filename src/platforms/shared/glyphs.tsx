/* Generic canvas glyphs shared by the DM replicas. Hand-drawn, not official assets. */

type P = { size?: number }

export const Chevron = ({ size = 26 }: P) => (
  <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
    <path d="M16 5 8 13l8 8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const PhoneOutline = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M6.6 3.5h2.2l1.4 4.1-2 1.5a12.5 12.5 0 0 0 6.7 6.7l1.5-2 4.1 1.4v2.2a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
    />
  </svg>
)

export const VideoOutline = ({ size = 26 }: P) => (
  <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
    <rect x="2.5" y="6.5" width="14.5" height="13" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.9" />
    <path d="m17.5 11 5.5-3.2v10.4L17.5 15" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
  </svg>
)

export const MoreDots = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="5" cy="12" r="1.8" fill="currentColor" />
    <circle cx="12" cy="12" r="1.8" fill="currentColor" />
    <circle cx="19" cy="12" r="1.8" fill="currentColor" />
  </svg>
)

export const Flag = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true">
    <path d="M4.5 20V3.5M4.5 4h11l-2 4 2 4h-11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const CameraFilled = ({ size = 20 }: P) => (
  <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
    <path d="M3.5 6h2.6l1.3-2h5.2l1.3 2h2.6a1 1 0 0 1 1 1v8.5a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Z" fill="currentColor" />
    <circle cx="10" cy="11" r="3" fill="none" stroke="#fff" strokeWidth="1.6" />
  </svg>
)

export const MicOutline = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <rect x="8.5" y="3" width="7" height="12" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const GalleryOutline = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="9" cy="9" r="1.8" fill="currentColor" />
    <path d="m4 18 5.5-5 4 3.5 2.5-2 4 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
)

export const StickerOutline = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 21a9 9 0 1 1 9-9v.5L12.5 21H12Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M12.5 21v-3.5a4 4 0 0 1 4-4H21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="9" cy="10" r="1.2" fill="currentColor" />
    <circle cx="14.5" cy="10" r="1.2" fill="currentColor" />
  </svg>
)

export const SmileOutline = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8 14.5a5 5 0 0 0 8 0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="9" cy="9.8" r="1.2" fill="currentColor" />
    <circle cx="15" cy="9.8" r="1.2" fill="currentColor" />
  </svg>
)

export const AtSign = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M16 8v5.5a2.5 2.5 0 0 0 5 0V12a9 9 0 1 0-3.5 7.1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const PlayFilled = ({ size = 18 }: P) => (
  <svg width={size} height={size} viewBox="0 0 18 18" aria-hidden="true">
    <path d="M5 2.8v12.4a.8.8 0 0 0 1.2.7l9.6-6.2a.8.8 0 0 0 0-1.4L6.2 2.1A.8.8 0 0 0 5 2.8Z" fill="currentColor" />
  </svg>
)

export const BlueCheck = ({ size = 14 }: P) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M8 .8l1.7 1.3 2.1-.2.7 2 1.9 1-.4 2.1 1.2 1.8-1.2 1.8.4 2.1-1.9 1-.7 2-2.1-.2L8 15.2l-1.7-1.3-2.1.2-.7-2-1.9-1 .4-2.1L.8 8l1.2-1.8-.4-2.1 1.9-1 .7-2 2.1.2Z"
      fill="#0095f6"
    />
    <path d="m5 8.2 2 2 4-4.4" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const ImageGlyph = ({ size = 40 }: P) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <rect x="4" y="8" width="32" height="24" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="14" cy="16" r="3" fill="currentColor" />
    <path d="m6 30 10-9 7 6 5-4 8 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
  </svg>
)
