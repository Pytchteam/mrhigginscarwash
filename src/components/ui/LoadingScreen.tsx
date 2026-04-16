import React from 'react';
import { motion } from 'motion/react';

export const LoadingScreen = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-bg flex items-center justify-center pointer-events-none"
    >
      <div className="flex flex-col items-center">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{ duration: 1.5, ease: "anticipate" }}
          className="h-1 bg-brand mb-4"
        />
        <div className="flex gap-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[11px] font-black uppercase tracking-[0.4em] text-fg"
          >
            Initializing
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-[11px] font-black uppercase tracking-[0.4em] text-brand"
          >
            Higgins.Restoration
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
};
