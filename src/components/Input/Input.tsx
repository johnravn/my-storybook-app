import './Input.css';

export interface InputProps {
  /**
   * The label for the input
   */
  label?: string;
  /**
   * The placeholder text
   */
  placeholder?: string;
  /**
   * The input value
   */
  value?: string;
  /**
   * Whether the input is disabled
   */
  disabled?: boolean;
  /**
   * Whether the input has an error state
   */
  error?: boolean;
  /**
   * Error message to display
   */
  errorMessage?: string;
  /**
   * The type of input
   */
  type?: 'text' | 'email' | 'password' | 'number';
  /**
   * Change handler
   */
  onChange?: (value: string) => void;
}

export const Input = ({
  label,
  placeholder,
  value,
  disabled = false,
  error = false,
  errorMessage,
  type = 'text',
  onChange,
}: InputProps) => {
  return (
    <div className="input-wrapper">
      {label && (
        <label className="input-label" htmlFor={label}>
          {label}
        </label>
      )}
      <input
        id={label}
        type={type}
        className={`input ${error ? 'input--error' : ''} ${disabled ? 'input--disabled' : ''}`}
        placeholder={placeholder}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
      />
      {error && errorMessage && (
        <span className="input-error">{errorMessage}</span>
      )}
    </div>
  );
};
