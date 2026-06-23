import { Icon } from './Icon';
import type { IconName } from './Icon';

interface PlaceholderImageProps {
  variant?: string;
  icon?: IconName;
  size?: number;
}

/** Miejsce na zdjęcie / grafikę — podmień na <img> z prawdziwym zasobem. */
export function PlaceholderImage({ variant, icon = 'photo', size = 22 }: PlaceholderImageProps) {
  return (
    <div className={`ph${variant ? ' ' + variant : ''}`}>
      <Icon name={icon} size={size} />
    </div>
  );
}
