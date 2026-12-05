import { useState } from "react";
import { CheckIcon, PlusIcon } from "@heroicons/react/20/solid";
import { palette } from "../data/seed";
import { cx } from "../lib/format";

interface Props {
  value: string[];
  onChange: (colors: string[]) => void;
}

// light swatches need a dark tick
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return r * 0.299 + g * 0.587 + b * 0.114 > 170;
};

const ColorPicker = ({ value, onChange }: Props) => {
  const [custom, setCustom] = useState("#3b6e8f");
  const toggle = (c: string) =>
    onChange(value.includes(c) ? value.filter((v) => v !== c) : [...value, c]);
  const extras = value.filter((c) => !palette.includes(c));

  return (
    <fieldset>
      <legend className="mb-1.5 flex w-full items-baseline justify-between text-sm font-medium">
        Colours
        <span className="text-xs font-normal text-muted">
          {value.length ? `${value.length} selected` : "Optional"}
        </span>
      </legend>
      <div className="flex flex-wrap gap-2">
        {[...palette, ...extras].map((c) => {
          const on = value.includes(c);
          return (
            <button
              key={c}
              type="button"
              onClick={() => toggle(c)}
              aria-pressed={on}
              aria-label={c}
              title={c}
              className={cx(
                "relative h-8 w-8 rounded-full transition",
                on
                  ? "ring-2 ring-ink ring-offset-2 ring-offset-card"
                  : "ring-1 ring-inset ring-black/10 hover:scale-110 dark:ring-white/15",
              )}
              style={{ backgroundColor: c }}
            >
              {on && (
                <CheckIcon
                  className={cx(
                    "absolute inset-0 m-auto h-4 w-4",
                    isLight(c) ? "text-black/70" : "text-white",
                  )}
                />
              )}
            </button>
          );
        })}
        <label className="relative flex h-8 items-center gap-1.5 rounded-full border border-dashed border-line pl-1 pr-2.5 text-xs text-muted hover:border-muted/60 hover:text-ink">
          <input
            type="color"
            value={custom}
            onChange={(e) => setCustom(e.target.value)}
            className="h-6 w-6 cursor-pointer rounded-full border-0 bg-transparent p-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0"
            aria-label="Pick a custom colour"
          />
          <button
            type="button"
            onClick={() =>
              !value.includes(custom) && onChange([...value, custom])
            }
            className="inline-flex items-center gap-0.5 font-medium"
          >
            <PlusIcon className="h-3.5 w-3.5" />
            Add
          </button>
        </label>
      </div>
    </fieldset>
  );
};

export default ColorPicker;
