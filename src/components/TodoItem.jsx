import React from 'react';
import { motion } from 'framer-motion';
import { Check, Trash2, Calendar, AlertCircle, Tag, Lock, Play } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export function TodoItem({ todo, onToggle, onDelete, onFocus }) {
    // Determine indicators
    const isUrgent = todo.urgency === 'high';
    const isImportant = todo.importance === 'high';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
            className={cn(
                "group flex items-start gap-3 p-3 rounded-xl transition-all border shadow-sm dark:shadow-none hover:shadow-md",
                "bg-white dark:bg-slate-800/40 border-slate-200 dark:border-white/5",
                "hover:bg-slate-50 dark:hover:bg-slate-800/80"
            )}
        >
            <button
                onClick={() => !todo.blockedBy && onToggle(todo.id)}
                disabled={!!todo.blockedBy}
                className={cn(
                    "flex-shrink-0 w-6 h-6 mt-0.5 rounded-full border-2 flex items-center justify-center transition-all duration-200",
                    todo.blockedBy
                        ? "border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 cursor-not-allowed"
                        : todo.completed
                            ? "bg-emerald-500 border-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                            : "border-slate-300 dark:border-slate-600 hover:border-slate-400 dark:hover:border-slate-500 bg-transparent"
                )}
            >
                {todo.blockedBy ? (
                    <Lock size={12} className="text-slate-400" />
                ) : (
                    <motion.div
                        initial={false}
                        animate={{ scale: todo.completed ? 1 : 0 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                        <Check size={14} className="text-white bg-transparent" />
                    </motion.div>
                )}
            </button>

            <div className="flex-grow min-w-0">
                <div className={cn(
                    "text-base transition-all duration-200 font-medium break-words leading-tight",
                    todo.completed
                        ? "text-slate-400 dark:text-slate-500 line-through decoration-slate-400 dark:decoration-slate-600 decoration-2"
                        : "text-slate-700 dark:text-slate-200"
                )}>
                    {todo.text}
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-2">
                    {/* Rank Badge */}
                    <span className="text-[10px] font-mono bg-slate-100 dark:bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                        #{todo.rank || '-'}
                    </span>

                    {/* Date Badge */}
                    {todo.dueDate && (
                        <span className={cn(
                            "flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border",
                            new Date(todo.dueDate) < new Date() && !todo.completed
                                ? "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border-red-200 dark:border-red-900/30"
                                : "bg-slate-50 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700"
                        )}>
                            <Calendar size={10} />
                            {format(new Date(todo.dueDate), "MMM d")}
                        </span>
                    )}

                    {/* Eisenhower Badges */}
                    {(isUrgent || isImportant) && (
                        <div className="flex gap-1">
                            {isUrgent && <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border border-amber-200 dark:border-amber-900/30 font-medium">Urgent</span>}
                            {isImportant && <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-900/30 font-medium">Important</span>}
                        </div>
                    )}

                    {/* Tags */}
                    {todo.tags && todo.tags.map((tag, i) => (
                        <span key={i} className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-900/30">
                            <Tag size={10} />
                            {tag.text}
                        </span>
                    ))}

                    {/* Procrastination Nudge */}
                    {todo.deferCount >= 3 && !todo.completed && (
                        <span className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 border border-orange-200 dark:border-orange-900/30 font-bold animate-pulse">
                            <AlertCircle size={10} />
                            Needs Focus?
                        </span>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                {!todo.completed && onFocus && (
                    <button
                        onClick={() => onFocus(todo)}
                        className="text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-500/10 p-2 rounded-lg transition-all"
                        title="Start Focus Session"
                    >
                        <Play size={18} />
                    </button>
                )}
                <button
                    onClick={() => onDelete(todo.id)}
                    className="text-slate-400 dark:text-slate-500 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-all p-2 rounded-lg flex-shrink-0"
                    title="Delete task"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </motion.div>
    );
}
