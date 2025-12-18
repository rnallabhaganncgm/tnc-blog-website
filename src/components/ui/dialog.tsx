"use client";

import React, {
  useEffect,
  useRef,
  ReactNode,
  cloneElement,
  isValidElement,
} from "react";
import { createPortal } from "react-dom";

type DialogProps = {
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

type TriggerProps = {
  children: ReactNode;
  asChild?: boolean;
};

type ContentProps = {
  children: ReactNode;
  className?: string;
  maxWidthClassName?: string;
};

type HeaderProps = {
  children?: ReactNode;
  className?: string;
};

type TitleProps = {
  children?: ReactNode;
  className?: string;
};

type CloseProps = {
  children: ReactNode;
  asChild?: boolean;
};

const DialogContext = React.createContext<{
  open: boolean;
  setOpen: (v: boolean) => void;
} | null>(null);

export function Dialog({ children, open, onOpenChange }: DialogProps) {
  // internal state if not provided
  const [internalOpen, setInternalOpen] = React.useState<boolean>(!!open);
  const controlled = typeof open === "boolean";

  useEffect(() => {
    if (controlled) setInternalOpen(!!open);
  }, [open, controlled]);

  const setOpen = (v: boolean) => {
    if (!controlled) setInternalOpen(v);
    if (onOpenChange) onOpenChange(v);
    if (controlled && !onOpenChange) {
      // controlled but no callback — still update internal for local behavior (best-effort)
      setInternalOpen(v);
    }
  };

  return (
    <DialogContext.Provider value={{ open: internalOpen, setOpen }}>
      <>{children}</>
    </DialogContext.Provider>
  );
}

export function DialogTrigger({ children, asChild = false }: TriggerProps) {
  const ctx = React.useContext(DialogContext);
  if (!ctx) {
    console.warn("DialogTrigger must be used inside a Dialog");
    return null;
  }
  const { setOpen } = ctx;

  // If child is passed asChild, clone and attach onClick
  if (asChild && isValidElement(children)) {
    return cloneElement(children as any, {
      onClick: (e: any) => {
        const childOnClick = (children as any).props?.onClick;
        childOnClick?.(e);
        setOpen(true);
      },
    });
  }

  // default trigger: button
  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="inline-flex items-center justify-center"
    >
      {children}
    </button>
  );
}

export function DialogContent({
  children,
  className = "",
  maxWidthClassName = "sm:max-w-3xl",
}: ContentProps) {
  const ctx = React.useContext(DialogContext);
  if (!ctx) {
    console.warn("DialogContent must be used inside a Dialog");
    return null;
  }
  const { open, setOpen } = ctx;

  const elRef = useRef<HTMLDivElement | null>(null);
  const lastActiveElementRef = useRef<HTMLElement | null>(null);

  // On open: store focused element and focus the content
  useEffect(() => {
    if (open) {
      lastActiveElementRef.current = document.activeElement as HTMLElement | null;
      // focus after portal mounted
      setTimeout(() => {
        elRef.current?.focus();
      }, 0);

      // prevent background scrolling
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    } else {
      // restore focus
      lastActiveElementRef.current?.focus?.();
    }
  }, [open]);

  // close on ESC key
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setOpen]);

  // overlay click (if clicking outside content) closes dialog
  function onOverlayClick(e: React.MouseEvent) {
    // if click happened directly on overlay (not inside content)
    if (e.target === e.currentTarget) {
      setOpen(false);
    }
  }

  // If not open, render nothing
  if (!open) return null;

  // Portal root - create container if not present
  const portalRootId = "dialog-portal-root";
  let portalRoot = document.getElementById(portalRootId);
  if (!portalRoot) {
    portalRoot = document.createElement("div");
    portalRoot.id = portalRootId;
    document.body.appendChild(portalRoot);
  }

  const content = (
    <div
      className="fixed inset-0 z-[2000] flex items-start md:items-center justify-center p-4 md:p-6"
      aria-modal="true"
      role="dialog"
      onMouseDown={onOverlayClick}
      // overlay background
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* content container */}
      <div
        ref={elRef}
        tabIndex={-1}
        className={`relative z-10 w-full ${maxWidthClassName} ${className}`}
        // stop propagation so overlay click can detect outside clicks
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );

  return createPortal(content, portalRoot);
}

/**
 * DialogHeader - simple wrapper for header area
 */
export function DialogHeader({ children, className = "" }: HeaderProps) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

/**
 * DialogTitle - heading for the dialog
 */
export function DialogTitle({ children, className = "" }: TitleProps) {
  return <h2 className={`text-lg font-semibold ${className}`}>{children}</h2>;
}

/**
 * DialogClose - close button; supports asChild to wrap existing element
 */
export function DialogClose({ children, asChild = false }: CloseProps) {
  const ctx = React.useContext(DialogContext);
  if (!ctx) {
    console.warn("DialogClose must be used inside a Dialog");
    return null;
  }
  const { setOpen } = ctx;

  if (asChild && isValidElement(children)) {
    return cloneElement(children as any, {
      onClick: (e: any) => {
        const childOnClick = (children as any).props?.onClick;
        childOnClick?.(e);
        setOpen(false);
      },
    });
  }

  return (
    <button
      type="button"
      onClick={() => setOpen(false)}
      aria-label="Close dialog"
      className="inline-flex items-center justify-center p-1 rounded hover:bg-slate-100"
    >
      {children}
    </button>
  );
}

/**
 * Default export - helpful if you prefer import Dialog from '@/components/ui/dialog'
 */
export default {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
};
