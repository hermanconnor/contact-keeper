import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import type { ReactNode } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
}

export const DialogFrame = ({ children, labelledBy, open, onClose }: Props) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby={labelledBy}
      className="relative z-50"
    >
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-slate-950/35 backdrop-blur-[2px] transition duration-200 ease-out data-closed:opacity-0"
      />

      <div className="fixed inset-0 w-screen overflow-y-auto p-4 sm:p-6">
        <div className="flex min-h-full items-center justify-center">
          <DialogPanel
            transition
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_80px_-24px_rgba(15,23,42,0.38)] transition duration-200 ease-out data-closed:scale-95 data-closed:opacity-0"
          >
            {children}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};
