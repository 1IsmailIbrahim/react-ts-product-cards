import { ReactNode } from "react";
import { Squares2X2Icon } from "@heroicons/react/24/outline";

const EmptyState = ({
  title,
  text,
  action,
}: {
  title: string;
  text: string;
  action: ReactNode;
}) => (
  <div className="flex flex-col items-center rounded-xl border border-dashed border-line px-6 py-20 text-center">
    <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent">
      <Squares2X2Icon className="h-6 w-6" />
    </span>
    <h2 className="mt-5 font-semibold">{title}</h2>
    <p className="mt-1 max-w-sm text-sm text-muted">{text}</p>
    <div className="mt-6">{action}</div>
  </div>
);

export default EmptyState;
