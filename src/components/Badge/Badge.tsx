import './Badge.css';

export interface BadgeProps {
  /**
   * The text content of the badge
   */
  label: string;
  /**
   * The color variant of the badge
   */
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  /**
   * The size of the badge
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Whether the badge is rounded
   */
  rounded?: boolean;
}

export const Badge = ({
  label,
  variant = 'default',
  size = 'medium',
  rounded = false,
}: BadgeProps) => {
  return (
    <span
      className={`badge badge--${variant} badge--${size} ${rounded ? 'badge--rounded' : ''}`}
    >
      {label}
    </span>
  );
};
