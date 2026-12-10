const labels = ["Project", "Documents", "Your details"];

export function Stepper({
  current,
  onSelect,
}: {
  current: 1 | 2 | 3;
  onSelect: (step: 1 | 2 | 3) => void;
}) {
  return (
    <ol className="stepper" aria-label="Intake progress">
      {labels.map((label, index) => {
        const step = (index + 1) as 1 | 2 | 3;
        const locked = step > current;
        return (
          <li key={label}>
            <button
              type="button"
              aria-current={step === current ? "step" : undefined}
              disabled={locked}
              onClick={() => onSelect(step)}
            >
              0{step} {label}
            </button>
          </li>
        );
      })}
    </ol>
  );
}
