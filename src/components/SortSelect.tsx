import { Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import {
  ArrowsUpDownIcon,
  CheckIcon,
  ChevronDownIcon,
} from "@heroicons/react/20/solid";
import { SortKey } from "../types";
import { cx } from "../lib/format";

const options: { value: SortKey; label: string; short: string }[] = [
  { value: "newest", label: "Newest first", short: "Newest" },
  { value: "price-asc", label: "Price, low to high", short: "Price ↑" },
  { value: "price-desc", label: "Price, high to low", short: "Price ↓" },
  { value: "name", label: "Name, A–Z", short: "Name" },
];

const SortSelect = ({
  value,
  onChange,
}: {
  value: SortKey;
  onChange: (s: SortKey) => void;
}) => {
  const current = options.find((o) => o.value === value) ?? options[0];
  return (
    <Listbox value={value} onChange={onChange}>
      {({ open }) => (
        <div className="relative">
          <Listbox.Button
            aria-label={`Sort products: ${current.label}`}
            className={cx(
              "flex h-10 items-center gap-2 rounded-lg border bg-field pl-3 pr-2.5 text-sm transition-colors hover:border-muted/50 focus:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/20",
              open ? "border-accent ring-2 ring-accent/20" : "border-line",
            )}
          >
            <ArrowsUpDownIcon className="h-4 w-4 text-muted" />
            <span className="hidden text-muted sm:inline">Sort</span>
            <span className="font-medium">{current.short}</span>
            <ChevronDownIcon
              className={cx(
                "ml-0.5 h-4 w-4 text-muted transition-transform",
                open && "rotate-180",
              )}
            />
          </Listbox.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="opacity-0 -translate-y-1"
            enterTo="opacity-100 translate-y-0"
            leave="transition ease-in duration-75"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Listbox.Options className="absolute right-0 z-30 mt-1.5 w-56 rounded-xl border border-line bg-card p-1 text-sm shadow-lift focus:outline-none">
              <p className="px-2.5 pb-1 pt-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                Sort by
              </p>
              {options.map((o) => (
                <Listbox.Option
                  key={o.value}
                  value={o.value}
                  className={({ active }) =>
                    cx(
                      "flex cursor-pointer items-center gap-2 rounded-lg px-2.5 py-2",
                      active && "bg-ink/5",
                    )
                  }
                >
                  {({ selected }) => (
                    <>
                      <span className={cx("flex-1", selected && "font-medium")}>
                        {o.label}
                      </span>
                      {selected && (
                        <CheckIcon className="h-4 w-4 text-accent" />
                      )}
                    </>
                  )}
                </Listbox.Option>
              ))}
            </Listbox.Options>
          </Transition>
        </div>
      )}
    </Listbox>
  );
};

export default SortSelect;
