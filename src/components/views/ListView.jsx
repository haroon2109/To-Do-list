import React from 'react';
import { TodoItem } from '../TodoItem';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { motion } from 'framer-motion';

export function ListView({ todos, onToggle, onDelete, onUpdate, onFocus }) {

    // We will add drag and drop later, first get the visual ready
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    return (
        <div className="space-y-3">
            {todos.length === 0 ? (
                <div className="text-center py-12 px-4 border-2 border-dashed border-slate-300 dark:border-slate-800 rounded-2xl text-slate-500 dark:text-slate-600">
                    <p className="text-lg font-medium mb-1">No tasks in this view!</p>
                    <p>Add a task to get started.</p>
                </div>
            ) : (
                todos.sort((a, b) => a.rank - b.rank).map((todo, index) => (
                    <div key={todo.id} className="relative flex items-center gap-3">
                        <div className="text-xs font-mono text-slate-400 dark:text-slate-600 w-4 text-right">
                            {index + 1}
                        </div>
                        <div className="flex-grow">
                            <TodoItem todo={todo} onToggle={onToggle} onDelete={onDelete} onFocus={onFocus} />
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}
