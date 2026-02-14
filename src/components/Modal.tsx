import { type ReactNode, useEffect } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  maxWidth?: string; // optional: "sm", "md", "lg", etc.
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
  // Close on ESC key
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      window.addEventListener("keydown", handleEsc);
    }

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center ">
      {/* Backdrop */}
      <div className="absolute inset-0 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Content */}
      <div
        className={`relative w-[90%] md:w-4xl h-[85vh] md:h-[70%] overflow-y-auto border-2 border-muted-foreground bg-background/95 rounded-2xl shadow-xl animate-in fade-in zoom-in-95 flex`}
      >
        <button
          onClick={onClose}
          className="absolute text-primaryText text-3xl top-4 right-4 z-100 p-2 rounded-lg bg-background hover:bg-black/10 transition"
        >
          x
        </button>
        {children}
      </div>
    </div>
  );
}
