import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, X, Timer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function FocusTimer({ activeTask, onTimeUpdate, onClose }) {
    const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 mins
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // focus, short, long
    const timerRef = useRef(null);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
                if (activeTask) {
                    onTimeUpdate(activeTask.id, 1); // Record 1 second
                }
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [isActive, timeLeft, activeTask, onTimeUpdate]);

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? 25 * 60 : mode === 'short' ? 5 * 60 : 15 * 60);
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(newMode === 'focus' ? 25 * 60 : newMode === 'short' ? 5 * 60 : 15 * 60);
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4"
        >
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-4 backdrop-blur-xl">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <Timer className="text-blue-500" size={18} />
                        <h3 className="font-semibold text-sm uppercase tracking-wider text-slate-500">
                            {activeTask ? `Focusing: ${activeTask.text.substring(0, 15)}...` : 'Focus Timer'}
                        </h3>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400">
                        <X size={16} />
                    </button>
                </div>

                <div className="text-5xl font-bold text-center text-slate-900 dark:text-white mb-6 font-mono">
                    {formatTime(timeLeft)}
                </div>

                <div className="flex justify-center gap-2 mb-6">
                    <button
                        onClick={() => switchMode('focus')}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${mode === 'focus' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                    >Pomodoro</button>
                    <button
                        onClick={() => switchMode('short')}
                        className={`px-3 py-1 rounded-full text-xs font-medium ${mode === 'short' ? 'bg-blue-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'}`}
                    >Short Break</button>
                </div>

                <div className="flex items-center justify-center gap-4">
                    <button
                        onClick={resetTimer}
                        className="p-3 bg-slate-100 dark:bg-slate-800 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                    >
                        <RotateCcw size={20} />
                    </button>
                    <button
                        onClick={toggleTimer}
                        className="p-4 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-500/30 hover:scale-105 active:scale-95 transition-all"
                    >
                        {isActive ? <Pause size={28} /> : <Play size={28} className="translate-x-0.5" />}
                    </button>
                    <div className="w-11" /> {/* Spacer */}
                </div>
            </div>
        </motion.div>
    );
}
