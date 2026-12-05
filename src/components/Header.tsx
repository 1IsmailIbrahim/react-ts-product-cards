import { useEffect, useState } from "react";
import { MoonIcon, PlusIcon, SunIcon } from "@heroicons/react/20/solid";
import Button from "./ui/Button";
import IconButton from "./ui/IconButton";

const Logo = () => (
  <a href="/" className="flex items-center gap-2.5 rounded-md">
    <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent">
      <span className="flex w-4 flex-col gap-[3px]">
        <span className="h-[3px] rounded-sm bg-accent-ink" />
        <span className="h-[3px] rounded-sm bg-accent-ink/70" />
        <span className="h-[3px] w-3 rounded-sm bg-accent-ink/45" />
      </span>
    </span>
    <span className="text-lg font-semibold tracking-tight">shelf</span>
  </a>
);

const ThemeToggle = () => {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark"),
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("shelf-theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <IconButton
      label={dark ? "Light theme" : "Dark theme"}
      onClick={() => setDark((d) => !d)}
    >
      {dark ? (
        <SunIcon className="h-5 w-5" />
      ) : (
        <MoonIcon className="h-5 w-5" />
      )}
    </IconButton>
  );
};

const Header = ({ onNew }: { onNew: () => void }) => (
  <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur-md">
    <div className="container flex h-16 items-center justify-between gap-4">
      <Logo />
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Button onClick={onNew} className="pl-3.5 sm:pl-4">
          <PlusIcon className="h-5 w-5" />
          <span>
            New<span className="hidden sm:inline"> product</span>
          </span>
          <kbd className="ml-1 hidden rounded border border-accent-ink/30 px-1.5 font-mono text-[11px] leading-5 text-accent-ink/80 lg:inline">
            N
          </kbd>
        </Button>
      </div>
    </div>
  </header>
);

export default Header;
