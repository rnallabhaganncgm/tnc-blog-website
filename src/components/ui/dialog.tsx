"use client";

import React, {
  useEffect,
  useRef,
  ReactNode,
  ReactElement,
  cloneElement,
  isValidElement,
  useContext,
  useState,
} from "react";
import { createPortal } from "react-dom";

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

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

type DialogContextType = {
  open: boolean;
  setOpen: (v: boolean) => void;
};

/* -------------------------------------------------------------------------- */
/*                                  Context                                   */
/* -------------------------------------------------------------------------- */

const DialogContext = React.createContext<DialogContextType | null>(null);

/* -------------------------------------------------------------------------- */
/*                                   Dialog                                   */
/* -------------------------------------------------------------------------- */

export function Dialog({ children, open, onOpenChange }: DialogProps) {
  const [internalOpen, setInternalOpen] = useState<boolean>(!!open);
  const controlled = typeof open === "boolean";

  useEffect(() => {
    if (controlled) setInternalOpen(!!open);
  }, [open, controlled]);

  const setOpen = (v: boolean) => {
    if (!controlled) setInternalOpen(v);
    onOpenChange?.(v);
    if (controlled && !onOpenChange) setInternalOpen(v);
  };

  return (
    <DialogContext.Provider value={{ open: internalOpen, setOpen }}>
      {children}
    </DialogContext.Provider>
  );
}

/* -------------------------------------------------------------------------- */
/*                               DialogTrigger                                */
/* -------------------------------------------------------------------------- */

export function DialogTrigger({ children, asChild = false }: TriggerProps) {
  const ctx = useContext(DialogContext);

  if (!ctx) {
    console.warn("DialogTrigger must be used inside Dialog");
    return null;
  }

  const { setOpen } = ctx;

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ onClick?: React.MouseEventHandler }>;

    return cloneElement(child, {
      onClick: (e) => {
        child.props.onClick?.(e);
        setOpen(true);
      },
    });
  }

  return (
    <button type="button" onClick={() => setOpen(true)}>
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*                               DialogContent                                */
/* -------------------------------------------------------------------------- */

export function DialogContent({
  children,
  className = "",
  maxWidthClassName = "sm:max-w-3xl",
}: ContentProps) {
  const ctx = useContext(DialogContext);

  const elRef = useRef<HTMLDivElement | null>(null);
  const lastActiveRef = useRef<HTMLElement | null>(null);

  const open = ctx?.open ?? false;
  const setOpen = ctx?.setOpen;

  /* ------------------------ focus + scroll lock ------------------------ */
  useEffect(() => {
    if (!ctx || !open) {
      lastActiveRef.current?.focus?.();
      return;
    }

    lastActiveRef.current = document.activeElement as HTMLElement;
    elRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [ctx, open]);

  /* ---------------------------- ESC close ----------------------------- */
  useEffect(() => {
    if (!ctx || !open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen?.(false);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ctx, open, setOpen]);

  if (!ctx || !open) return null;

  const portalId = "dialog-portal-root";
  let portalRoot = document.getElementById(portalId);

  if (!portalRoot) {
    portalRoot = document.createElement("div");
    portalRoot.id = portalId;
    document.body.appendChild(portalRoot);
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setOpen?.(false);
      }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div
        ref={elRef}
        tabIndex={-1}
        className={`relative z-10 w-full ${maxWidthClassName} ${className}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>,
    portalRoot
  );
}

/* -------------------------------------------------------------------------- */
/*                            Header / Title / Close                           */
/* -------------------------------------------------------------------------- */

export function DialogHeader({ children, className = "" }: HeaderProps) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

export function DialogTitle({ children, className = "" }: TitleProps) {
  return <h2 className={`text-lg font-semibold ${className}`}>{children}</h2>;
}

export function DialogClose({ children, asChild = false }: CloseProps) {
  const ctx = useContext(DialogContext);

  if (!ctx) {
    console.warn("DialogClose must be used inside Dialog");
    return null;
  }

  const { setOpen } = ctx;

  if (asChild && isValidElement(children)) {
    const child = children as ReactElement<{ onClick?: React.MouseEventHandler }>;

    return cloneElement(child, {
      onClick: (e) => {
        child.props.onClick?.(e);
        setOpen(false);
      },
    });
  }

  return (
    <button type="button" onClick={() => setOpen(false)} aria-label="Close dialog">
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Default Export                                */
/* -------------------------------------------------------------------------- */

const DialogComponents = {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
};

export default DialogComponents;

