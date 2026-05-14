"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

type ToastProps = {
  message: string;
  open: boolean;
};

export function Toast({ message, open }: ToastProps) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed bottom-6 right-5 z-50 flex items-center gap-3 rounded-2xl bg-toss-text px-5 py-4 text-sm font-bold text-white shadow-2xl"
          initial={{ opacity: 0, x: 40, y: 10 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 40, y: 10 }}
        >
          <CheckCircle2 className="h-5 w-5 text-toss-green" aria-hidden />
          {message}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
