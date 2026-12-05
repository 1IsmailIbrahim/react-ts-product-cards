import { Dialog as HDialog, Transition } from "@headlessui/react";
import { Fragment, ReactNode } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { cx } from "../../lib/format";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  size?: "sm" | "lg";
}

const Dialog = ({
  open,
  onClose,
  title,
  description,
  children,
  size = "sm",
}: Props) => (
  <Transition show={open} as={Fragment}>
    <HDialog onClose={onClose} className="relative z-50">
      <Transition.Child
        as={Fragment}
        enter="ease-out duration-200"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="ease-in duration-150"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <div
          className="fixed inset-0 bg-ink/40 dark:bg-black/60"
          aria-hidden="true"
        />
      </Transition.Child>

      <div className="fixed inset-0 overflow-y-auto">
        <div
          className={cx(
            "flex min-h-full justify-center",
            size === "lg"
              ? "items-end sm:items-center sm:p-6"
              : "items-center p-4",
          )}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-200"
            enterFrom="opacity-0 translate-y-3"
            enterTo="opacity-100 translate-y-0"
            leave="ease-in duration-150"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 translate-y-3"
          >
            <HDialog.Panel
              className={cx(
                "w-full bg-card shadow-lift ring-1 ring-line",
                size === "lg"
                  ? "max-w-4xl rounded-t-2xl sm:rounded-2xl"
                  : "max-w-md rounded-2xl",
              )}
            >
              <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6">
                <div>
                  <HDialog.Title className="text-base font-semibold">
                    {title}
                  </HDialog.Title>
                  {description && (
                    <HDialog.Description className="mt-1 text-sm text-muted">
                      {description}
                    </HDialog.Description>
                  )}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close"
                  className="-mr-2 -mt-1 rounded-lg p-2 text-muted hover:bg-ink/5 hover:text-ink"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>
              {children}
            </HDialog.Panel>
          </Transition.Child>
        </div>
      </div>
    </HDialog>
  </Transition>
);

export default Dialog;
