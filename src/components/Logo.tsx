/* interface LogoProps {
  size?: number;
}

/** Czarny łabędź z białym sercem na soczyście zielonym kafelku. */
/*export function Logo({ size = 34 }: LogoProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#2E8B4F" />
      <ellipse cx="21" cy="26" rx="12" ry="8" fill="#111" />
      <path d="M28,21 C30,13 26,7 19,6 C17,5.8 16,7 17.5,7.6 C22,9 24,14 23,20 Z" fill="#111" />
      <circle cx="18" cy="6" r="2.6" fill="#111" />
      <path d="M15.6,5.6 L11,6.4 L15.6,7.6 Z" fill="#111" />
      <g transform="translate(16.4,23) scale(0.36)" fill="#fff">
        <path d="M12,21 C12,21 3,14 3,8.5 C3,5.4 5.4,3 8.5,3 C10.3,3 11.9,4 12,5.6 C12.1,4 13.7,3 15.5,3 C18.6,3 21,5.4 21,8.5 C21,14 12,21 12,21 Z" />
      </g>
    </svg>
  );
}
*/

interface LogoProps {
  size?: number;
}

/** Logo zastępcze — jednolity zielony prostokąt. */
export function Logo({ size = 34 }: LogoProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} aria-hidden="true">
      <rect width="40" height="40" rx="9" fill="#2E8B4F" />
    </svg>
  );
}
