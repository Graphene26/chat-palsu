/* Hand-drawn glyphs that read as the WhatsApp UI. Not official assets. */

type P = { size?: number }

export const WaBack = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M15 4.5 7.5 12l7.5 7.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const WaVideo = ({ size = 26 }: P) => (
  <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
    <rect x="2.5" y="7" width="14" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="1.9" />
    <path d="m17 11.2 5.2-3v9.6l-5.2-3" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
  </svg>
)

export const WaPhone = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M6.6 3.5h2.2l1.4 4.1-2 1.5a12.5 12.5 0 0 0 6.7 6.7l1.5-2 4.1 1.4v2.2a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  </svg>
)

export const WaPlus = ({ size = 26 }: P) => (
  <svg width={size} height={size} viewBox="0 0 26 26" aria-hidden="true">
    <path d="M13 4v18M4 13h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
)

export const WaSticker = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true">
    <path d="M4 3h14a1 1 0 0 1 1 1v8l-7 7H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    <path d="M12 19v-5a2 2 0 0 1 2-2h5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
  </svg>
)

export const WaCamera = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M4 7.5h3l1.6-2.5h6.8L17 7.5h3a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="12" cy="13" r="3.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
)

export const WaMic = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <rect x="8.5" y="3" width="7" height="12" rx="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
)

export const WaMicSolid = ({ size = 14 }: P) => (
  <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
    <rect x="4.5" y="1" width="5" height="8" rx="2.5" fill="currentColor" />
    <path d="M2.8 6.8a4.2 4.2 0 0 0 8.4 0M7 11v2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
)

export const WaPlay = ({ size = 22 }: P) => (
  <svg width={size} height={size} viewBox="0 0 22 22" aria-hidden="true">
    <path d="M6 3.6v14.8a1 1 0 0 0 1.5.9l11.6-7.4a1 1 0 0 0 0-1.8L7.5 2.7A1 1 0 0 0 6 3.6Z" fill="currentColor" />
  </svg>
)

export const WaTick = () => (
  <svg width="12" height="11" viewBox="0 0 12 11" aria-hidden="true">
    <path d="m1.5 6 3 3 6-7.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const WaDoubleTick = () => (
  <svg width="17" height="11" viewBox="0 0 17 11" aria-hidden="true">
    <path d="m1.2 6 3 3 6-7.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m7.4 8.4.6.6 6-7.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export const WaVerified = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <path
      d="M8 .8l1.7 1.3 2.1-.2.7 2 1.9 1-.4 2.1 1.2 1.8-1.2 1.8.4 2.1-1.9 1-.7 2-2.1-.2L8 15.2l-1.7-1.3-2.1.2-.7-2-1.9-1 .4-2.1L.8 8l1.2-1.8-.4-2.1 1.9-1 .7-2 2.1.2Z"
      fill="#25d366"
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

/** Shell-side platform mark (multicolor marks are allowed in the shell per DESIGN.md §6.4). */
export const WhatsAppLogo = ({ size = 16 }: P) => (
  <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="8" cy="8" r="8" fill="#25d366" />
    <path d="M4.2 12.1l.6-2.1A4.1 4.1 0 1 1 6.3 11.5l-2.1.6Z" fill="none" stroke="#fff" strokeWidth="1.1" strokeLinejoin="round" />
  </svg>
)
