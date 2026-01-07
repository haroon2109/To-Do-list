import React, { useState } from 'react';
import { Plus, Calendar, Tag, AlertTriangle, Star, Check } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function AddTodo({ onAdd, todos }) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [text, setText] = useState('');

    // Advanced State
    const [dueDate, setDueDate] = useState('');
    const [isImportant, setIsImportant] = useState(false);
    const [isUrgent, setIsUrgent] = useState(false);
    const [selectedTag, setSelectedTag] = useState('default'); // 'energy', 'location'
    const [blockerId, setBlockerId] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd({
                text: text.trim(),
                dueDate: dueDate || null,
                importance: isImportant ? 'high' : 'low',
                urgency: isUrgent ? 'high' : 'low',
                tags: selectedTag !== 'default' ? [{ type: 'context', text: selectedTag }] : [],
                blockedBy: blockerId || null
            });

            // Reset
            setText('');
            setDueDate('');
            setIsImportant(false);
            setIsUrgent(false);
            setSelectedTag('default');
            setBlockerId('');
            setIsExpanded(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative group z-20">
            <div className={cn(
                "relative w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm transition-all overflow-hidden",
                isExpanded ? "ring-2 ring-blue-500/20 border-blue-500/50" : "hover:border-slate-300 dark:hover:border-slate-700"
            )}>

                {/* Main Input */}
                <div className="flex items-center p-2">
                    <input
                        type="text"
                        value={text}
                        onFocus={() => setIsExpanded(true)}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Add a new task..."
                        className="flex-grow bg-transparent border-none p-3 text-slate-900 dark:text-slate-200 placeholder:text-slate-400 focus:outline-none"
                    />
                    <button
                        type="submit"
                        disabled={!text.trim()}
                        className="p-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 rounded-xl text-white transition-all shadow-lg shadow-blue-900/20 hover:scale-105 active:scale-95"
                    >
                        <Plus size={20} />
                    </button>
                </div>

                {/* Expanded Options */}
                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="border-t border-slate-100 dark:border-slate-800/50"
                        >
                            <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">

                                {/* Due Date */}
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Due Date</label>
                                    <div className="relative">
                                        <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                        <input
                                            type="date"
                                            value={dueDate}
                                            onChange={(e) => setDueDate(e.target.value)}
                                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2 pl-9 pr-3 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                        />
                                    </div>
                                </div>

                                {/* Dependency */}
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Blocked By</label>
                                    <select
                                        value={blockerId}
                                        onChange={(e) => setBlockerId(e.target.value)}
                                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg py-2 px-3 text-sm text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                                    >
                                        <option value="">None</option>
                                        {todos.map(t => (
                                            <option key={t.id} value={t.id}>{t.text.substring(0, 20)}...</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Tags */}
                                <div className="space-y-1 sm:col-span-2">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">Priority & Context</label>
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setIsImportant(!isImportant)}
                                            className={cn(
                                                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-all",
                                                isImportant
                                                    ? "bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400"
                                                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                                            )}
                                        >
                                            <Star size={14} className={isImportant ? "fill-current" : ""} /> Important
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsUrgent(!isUrgent)}
                                            className={cn(
                                                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm border transition-all",
                                                isUrgent
                                                    ? "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400"
                                                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                                            )}
                                        >
                                            <AlertTriangle size={14} /> Urgent
                                        </button>

                                        <select
                                            value={selectedTag}
                                            onChange={(e) => setSelectedTag(e.target.value)}
                                            className="px-3 py-1.5 rounded-lg text-sm border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 focus:outline-none"
                                        >
                                            <option value="default">No Tag</option>
                                            <option value="High Energy">⚡ High Energy</option>
                                            <option value="Low Energy">🔋 Low Energy</option>
                                            <option value="Office">🏢 Office</option>
                                            <option value="Home">🏠 Home</option>
                                        </select>
                                    </div>
                                </div>

                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Overlay to close on click outside */}
            {isExpanded && (
                <div className="fixed inset-0 z-[-1]" onClick={() => setIsExpanded(false)} />
            )}
        </form>
    );
}
