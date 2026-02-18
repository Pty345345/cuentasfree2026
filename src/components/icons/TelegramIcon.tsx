/**
 * Telegram brand icon (paper plane only).
 * Uses `currentColor` so the container controls the color.
 */
export const TelegramIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <path
      d="M17.784 7.23c.14-.58-.51-1.026-1.05-.79L5.86 10.64c-.75.3-.742 1.363.013 1.65l2.72 1.035 1.04 3.262c.14.44.69.6 1.05.31l1.52-1.23 2.9 2.12c.41.3 1 .07 1.1-.46l1.58-9.1z"
      fill="currentColor"
    />
    <path
      d="M10.08 14.16l-.4 2.86c.58 0 .83-.25 1.12-.55l1.69-1.62-2.41-1.69z"
      fill="currentColor"
      opacity="0.85"
    />
  </svg>
);

export default TelegramIcon;
