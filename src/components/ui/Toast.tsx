"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

interface ToastProps {
  message: string;
  open: boolean;
  onClose: () => void;
}

export function Toast({ message, open, onClose }: ToastProps) {
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(onClose, 4500);
    return () => window.clearTimeout(id);
  }, [open, onClose, message]);

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 bottom-[calc(var(--ticket-bar-h)+16px)] z-[55] flex justify-center md:inset-x-auto md:right-10 md:bottom-10"
    >
      {open && (
        <div
          data-toast=""
          className="pointer-events-auto flex max-w-md items-center gap-4 border border-line bg-surface px-5 py-4 text-small text-bone"
        >
          <span className="live-dot" aria-hidden="true" />
          <span>{message}</span>
          <button
            type="button"
            onClick={onClose}
            className="font-label -my-3 -mr-3 min-h-11 min-w-11 px-2 text-mute transition-colors duration-200 hover:text-lime"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}

const ToastContext = createContext<(message: string) => void>(() => {});

export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const show = useCallback((m: string) => {
    setMessage(m);
    setOpen(true);
  }, []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => show, [show]);
  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toast message={message} open={open} onClose={close} />
    </ToastContext.Provider>
  );
}
