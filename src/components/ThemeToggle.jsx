import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'framer-motion';

export function ThemeToggle({ isDark, toggle }) {
    return (
        <button
            onClick={toggle}
            className="relative p-2 rounded-xl bg-white/10 hover:bg-white/20 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-white/5 active:scale-95"
            aria-label="Toggle theme"
        >
            <div className="relative w-6 h-6">
                <motion.div
                    initial={false}
                    animate={{
                        scale: isDark ? 1 : 0,
                        opacity: isDark ? 1 : 0,
                        rotate: isDark ? 0 : 90,
                    }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <Moon size={20} className="text-slate-100" />
                </motion.div>
                <motion.div
                    initial={false}
                    animate={{
                        scale: !isDark ? 1 : 0,
                        opacity: !isDark ? 1 : 0,
                        rotate: !isDark ? 0 : -90,
                    }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0 flex items-center justify-center"
                >
                    <Sun size={20} className="text-amber-500" />
                </motion.div>
            </div>
        </button>
    );
}
