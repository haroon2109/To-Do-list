import { List, LayoutGrid, Calendar, Grid2X2, BarChart2 } from 'lucide-react';
import { cn } from '../lib/utils';

export function ViewToggle({ currentView, onViewChange }) {
    const views = [
        { id: 'list', icon: List, label: 'List' },
        { id: 'kanban', icon: LayoutGrid, label: 'Kanban' },
        { id: 'eisenhower', icon: Grid2X2, label: 'Eisenhower' },
        { id: 'calendar', icon: Calendar, label: 'Calendar' },
        { id: 'analytics', icon: BarChart2, label: 'Stats' },
    ];

    return (
        <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-xl mb-6">
            {views.map((view) => (
                <button
                    key={view.id}
                    onClick={() => onViewChange(view.id)}
                    className={cn(
                        "flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200",
                        currentView === view.id
                            ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    )}
                    title={view.label}
                >
                    <view.icon size={18} />
                    <span className="hidden sm:inline">{view.label}</span>
                </button>
            ))}
        </div>
    );
}
