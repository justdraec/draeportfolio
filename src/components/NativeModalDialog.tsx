import React, { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

interface NativeModalDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

/**
 * Native top-layer modal built on <dialog>.showModal().
 * High-contrast #FFFFFF wireframe modal matching the light canvas.
 */
const NativeModalDialog: React.FC<NativeModalDialogProps> = ({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = "max-w-4xl",
  children,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
    } else if (dialog.open && typeof dialog.close === "function") {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (typeof HTMLDialogElement !== "undefined" && "closedBy" in HTMLDialogElement.prototype) {
      return;
    }

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className={`native-modal m-auto w-[calc(100%-1.5rem)] ${maxWidthClass} max-h-[90vh] rounded-[26px] border border-black/75 bg-white p-0 text-black overflow-hidden shadow-2xl`}
    >
      <div className="flex flex-col max-h-[90vh]">
        <div className="flex items-start justify-between gap-4 border-b border-black/15 bg-white px-6 py-5 sm:px-8">
          <div className="min-w-0">
            {subtitle && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-500 mb-1">
                {subtitle}
              </p>
            )}
            <h1
              id={titleId}
              className="font-display text-lg sm:text-2xl uppercase tracking-tight text-black leading-snug"
            >
              {title}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close modal"
            className="shrink-0 inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/60 bg-white text-black hover:bg-black hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          {open ? children : null}
        </div>
      </div>
    </dialog>
  );
};

export default NativeModalDialog;
