import { type ReactNode, useEffect } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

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
      // Lock scroll on both body and html for robustness
      document.body.classList.add("no-scroll");
      document.documentElement.classList.add("no-scroll");
    }

    return () => {
      window.removeEventListener("keydown", handleEsc);
      // Unlock scroll
      document.body.classList.remove("no-scroll");
      document.documentElement.classList.remove("no-scroll");
    };
  }, [isOpen, onClose]);

  // if (!isOpen) return null; // Removed early return to handle exit animations via AnimatePresence

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 backdrop-blur-sm bg-black/20 pointer-events-auto"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300, duration: 0.2 }}
            className={`relative w-[90%] md:w-4xl h-[85vh] md:h-[70%] overflow-hidden border-2 border-muted-foreground bg-background/95 rounded-2xl shadow-xl flex pointer-events-auto`}
          >
            {children}
            <button
              onClick={onClose}
              className="absolute text-primaryText top-4 right-4 z-[200] p-2 rounded-lg bg-background/80 hover:bg-white/10 transition backdrop-blur-sm"
            >
              <X size={24} />
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
