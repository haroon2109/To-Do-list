import React from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, isToday, addDays } from 'date-fns';
import { cn } from '../../lib/utils';
import { DndContext, useDraggable, useDroppable } from '@dnd-kit/core';

function DraggableTask({ todo }) {
    const { attributes, listeners, setNodeRef, transform } = useDraggable({
        id: `task-${todo.id}`,
        data: todo
    });

    const style = transform ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
    } : undefined;

    return (
        <div
            ref={setNodeRef}
            style={style}
            {...listeners}
            {...attributes}
            className="text-[10px] leading-tight truncate px-1.5 py-1 rounded-md bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/50 cursor-grab active:cursor-grabbing shadow-sm mb-1"
        >
            {todo.text}
        </div>
    );
}

function DroppableDay({ date, todos, isCurrentMonth }) {
    const { setNodeRef, isOver } = useDroppable({
        id: `day-${date.toISOString()}`,
        data: { date }
    });

    const dayTodos = todos.filter(t => t.dueDate && isSameDay(new Date(t.dueDate), date) && !t.completed);

    return (
        <div
            ref={setNodeRef}
            className={cn(
                "min-h-[100px] p-1 border-t border-r border-slate-100 dark:border-slate-800/50 relative transition-colors",
                !isCurrentMonth && "bg-slate-50/50 dark:bg-slate-900/50 text-slate-400",
                isToday(date) && "bg-blue-50/50 dark:bg-blue-900/10",
                isOver && "bg-blue-500/20 ring-2 ring-blue-500/50 inset-0 z-10"
            )}
        >
            <span className={cn(
                "text-xs font-medium w-6 h-6 flex items-center justify-center rounded-full mb-1",
                isToday(date) ? "bg-blue-500 text-white" : "text-slate-700 dark:text-slate-300"
            )}>
                {format(date, "d")}
            </span>
            <div className="flex flex-col gap-0.5">
                {dayTodos.map(t => (
                    <DraggableTask key={t.id} todo={t} />
                ))}
            </div>
        </div>
    );
}

export function CalendarView({ todos, onUpdate }) {
    const currentDate = new Date();
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const allDays = eachDayOfInterval({ start: startDate, end: endDate });

    const unscheduledTodos = todos.filter(t => !t.dueDate && !t.completed);

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (over && active.data.current) {
            const todo = active.data.current;
            const newDate = over.data.current.date;
            onUpdate(todo.id, { dueDate: newDate.toISOString() });
        }
    };

    return (
        <DndContext onDragEnd={handleDragEnd}>
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Unscheduled / Drag Bin */}
                <div className="lg:w-64 flex-shrink-0">
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 px-2">Time Blocking Bin</h3>
                    <div className="bg-slate-100/50 dark:bg-slate-900/50 rounded-2xl p-3 border border-slate-200 dark:border-slate-800 min-h-[200px]">
                        <p className="text-[10px] text-slate-400 mb-3 text-center">Drag tasks onto the calendar to schedule them.</p>
                        <div className="flex flex-col gap-2">
                            {unscheduledTodos.map(t => (
                                <DraggableTask key={t.id} todo={t} />
                            ))}
                            {unscheduledTodos.length === 0 && (
                                <div className="py-8 text-center text-slate-400 text-xs">No unscheduled tasks.</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Calendar Grid */}
                <div className="flex-grow bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="p-4 border-b border-slate-200 dark:border-slate-800 font-bold text-center text-xl text-slate-800 dark:text-slate-200">
                        {format(monthStart, "MMMM yyyy")}
                    </div>
                    <div className="grid grid-cols-7 text-xs font-bold text-slate-500 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/30 uppercase tracking-widest">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                            <div key={d} className="py-3 text-center">{d}</div>
                        ))}
                    </div>
                    <div className="grid grid-cols-7">
                        {allDays.map(date => (
                            <DroppableDay
                                key={date.toISOString()}
                                date={date}
                                todos={todos}
                                isCurrentMonth={isSameMonth(date, monthStart)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </DndContext>
    );
}
