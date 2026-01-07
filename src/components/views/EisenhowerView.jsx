import React from 'react';
import { TodoItem } from '../TodoItem';

export function EisenhowerView({ todos, onToggle, onDelete, onFocus }) {
    const quadrants = [
        { id: 'do_first', label: 'Do First (Urgent & Important)', styling: 'border-red-500/20 bg-red-500/5' },
        { id: 'schedule', label: 'Schedule (Important & Not Urgent)', styling: 'border-blue-500/20 bg-blue-500/5' },
        { id: 'delegate', label: 'Delegate (Urgent & Not Important)', styling: 'border-amber-500/20 bg-amber-500/5' },
        { id: 'dont_do', label: 'Eliminate (Not Urgent & Not Important)', styling: 'border-slate-500/20 bg-slate-500/5' },
    ];

    const getQuadrant = (todo) => {
        if (todo.importance === 'high' && todo.urgency === 'high') return 'do_first';
        if (todo.importance === 'high' && todo.urgency === 'low') return 'schedule';
        if (todo.importance === 'low' && todo.urgency === 'high') return 'delegate';
        return 'dont_do';
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {quadrants.map(quad => (
                <div key={quad.id} className={`rounded-2xl p-4 border ${quad.styling} min-h-[200px]`}>
                    <h3 className="font-semibold text-slate-700 dark:text-slate-300 mb-4">{quad.label}</h3>
                    <div className="space-y-3">
                        {todos
                            .filter(t => getQuadrant(t) === quad.id && !t.completed)
                            .map(todo => (
                                <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} onFocus={onFocus} />
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
