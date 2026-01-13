import './Button.css';

export interface ButtonProps {
  /**
   * The label text of the button
   */
  label: string;
  /**
   * The variant style of the button
   */
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  /**
   * The size of the button
   */
  size?: 'small' | 'medium' | 'large';
  /**
   * Whether the button is disabled
   */
  disabled?: boolean;
  /**
   * Click handler
   */
  onClick?: () => void;
}

export const Button = ({
  label,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
}: ButtonProps) => {
  return (
    <button
      type="button"
      className={`button button--${variant} button--${size}`}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
};
