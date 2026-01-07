import React from 'react';
import { TodoItem } from '../TodoItem';

export function KanbanView({ todos, onToggle, onDelete, onFocus }) {
    const columns = [
        { id: 'todo', label: 'To Do', status: false },
        { id: 'done', label: 'Done', status: true },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 h-full">
            {columns.map(col => (
                <div key={col.id} className="bg-slate-100 dark:bg-slate-900/50 rounded-2xl p-4 flex flex-col gap-4 min-h-[300px]">
                    <h3 className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        {col.label}
                        <span className="text-xs bg-slate-200 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">
                            {todos.filter(t => t.completed === col.status).length}
                        </span>
                    </h3>
                    <div className="space-y-3">
                        {todos
                            .filter(t => t.completed === col.status)
                            .map(todo => (
                                <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onFocus={onFocus} />
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
