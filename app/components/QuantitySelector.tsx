type QuantitySelectorProps = {
  quantity: number;
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
  size?: "large" | "small";
  disabled?: boolean;
  // What the quantity belongs to, for screen readers.
  label: string;
};

function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 99,
  size = "large",
  disabled,
  label,
}: QuantitySelectorProps) {
  const buttonClasses =
    "subtitle h-full flex-1 cursor-pointer text-nx-neutral-black/25 transition-colors hover:text-primary disabled:cursor-not-allowed disabled:hover:text-nx-neutral-black/25";

  return (
    <div
      role="group"
      aria-label={`Quantity of ${label}`}
      className={`flex shrink-0 items-center bg-nx-neutral-100 ${size === "large" ? "h-12 w-30" : "h-8 w-24"}`}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        className={buttonClasses}
        disabled={disabled || quantity <= min}
        onClick={() => onChange(quantity - 1)}
      >
        -
      </button>
      <span className="subtitle w-6 text-center" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        className={buttonClasses}
        disabled={disabled || quantity >= max}
        onClick={() => onChange(quantity + 1)}
      >
        +
      </button>
    </div>
  );
}

export default QuantitySelector;
