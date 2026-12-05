import { Fragment } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/20/solid";
import { categories } from "../data/seed";
import { cx } from "../lib/format";

interface Props {
  value: string;
  onChange: (id: string) => void;
}

const CategorySelect = ({ value, onChange }: Props) => {
  const selected = categories.find((c) => c.id === value) ?? categories[0];
  return (
    <Listbox value={selected.id} onChange={onChange}>
      <div className="relative">
        <Listbox.Label className="mb-1.5 block text-sm font-medium">
          Category
        </Listbox.Label>
        <Listbox.Button className="relative flex h-11 w-full items-center gap-2.5 rounded-lg border border-line bg-field pl-1.5 pr-9 text-left text-sm hover:border-muted/50 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20">
          <img
            src={selected.imageURL}
            alt=""
            className="h-8 w-8 rounded-md object-cover"
          />
          <span className="truncate">{selected.name}</span>
          <ChevronUpDownIcon className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        </Listbox.Button>
        <Transition
          as={Fragment}
          leave="transition ease-in duration-100"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <Listbox.Options className="absolute z-10 mt-1.5 max-h-64 w-full overflow-auto rounded-xl border border-line bg-card p-1 text-sm shadow-lift focus:outline-none">
            {categories.map((c) => (
              <Listbox.Option
                key={c.id}
                value={c.id}
                className={({ active }) =>
                  cx(
                    "flex cursor-pointer items-center gap-2.5 rounded-lg p-1.5 pr-3",
                    active && "bg-ink/5",
                  )
                }
              >
                {({ selected: isSelected }) => (
                  <>
                    <img
                      src={c.imageURL}
                      alt=""
                      className="h-7 w-7 rounded-md object-cover"
                    />
                    <span
                      className={cx(
                        "flex-1 truncate",
                        isSelected && "font-medium",
                      )}
                    >
                      {c.name}
                    </span>
                    {isSelected && (
                      <CheckIcon className="h-4 w-4 text-accent" />
                    )}
                  </>
                )}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
};

export default CategorySelect;
