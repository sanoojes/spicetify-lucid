import type { ToggleProps } from "@/types/uiSchema.ts";

const Toggle: React.FC<ToggleProps> = ({
  isChecked,
  onChange,
  className = "",
  disabled = false,
  label = "Toggle",
}) => {
  const handleChange: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    if (disabled) return;
    onChange?.(e.target.checked);
  };

  return (
    <label
      className={`lucid-toggle${isChecked ? " is-checked" : ""}${disabled ? " is-disabled" : ""}${className ? ` ${className}` : ""}`}
    >
      <input
        aria-label={label}
        role="switch"
        aria-checked={isChecked}
        className="lucid-toggle-input"
        type="checkbox"
        checked={isChecked}
        disabled={disabled}
        onChange={handleChange}
      />
      <span className="lucid-toggle-track" aria-hidden="true">
        <span className="lucid-toggle-thumb" />
      </span>
    </label>
  );
};

export default Toggle;
