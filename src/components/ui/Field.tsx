import { ReactNode } from "react";

interface Props {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  children: ReactNode;
}

const Field = ({ id, label, error, hint, children }: Props) => (
  <div>
    <div className="mb-1.5 flex items-baseline justify-between gap-3">
      <label htmlFor={id} className="text-sm font-medium">
        {label}
      </label>
      {hint && <span className="text-xs text-muted">{hint}</span>}
    </div>
    {children}
    {error && (
      <p id={`${id}-error`} className="mt-1.5 text-xs text-danger">
        {error}
      </p>
    )}
  </div>
);

export default Field;
