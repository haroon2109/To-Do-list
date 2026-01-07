import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AddTodo } from './components/AddTodo';
import { ThemeToggle } from './components/ThemeToggle';
import { ViewToggle } from './components/ViewToggle';
import { ListView } from './components/views/ListView';
import { KanbanView } from './components/views/KanbanView';
import { EisenhowerView } from './components/views/EisenhowerView';
import { CalendarView } from './components/views/CalendarView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { FocusTimer } from './components/FocusTimer';

function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof localStorage !== 'undefined' && localStorage.getItem('theme')) {
      return localStorage.getItem('theme') === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [currentView, setCurrentView] = useState('list');
  const [activeFocusTask, setActiveFocusTask] = useState(null);

  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map((t, i) => ({
          ...t,
          rank: t.rank || i + 1,
          importance: t.importance || 'low',
          urgency: t.urgency || 'low',
          tags: t.tags || [],
          dueDate: t.dueDate || null,
          blockedBy: t.blockedBy || null,
          timeSpent: t.timeSpent || 0,
          deferCount: t.deferCount || 0,
          timeBlocks: t.timeBlocks || [],
          createdDate: t.createdDate || new Date().toISOString(),
          completedDate: t.completedDate || null
        }));
      } catch (e) {
        return [];
      }
    }
    return [
      {
        id: 1, text: 'Welcome to your premium To-Do app', completed: false, rank: 1,
        importance: 'low', urgency: 'low', tags: [], timeSpent: 0, deferCount: 0,
        createdDate: new Date().toISOString()
      },
    ];
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const toggleTheme = () => setIsDark(!isDark);

  const addTodo = (todoData) => {
    const newTodo = {
      id: Date.now(),
      ...todoData,
      completed: false,
      rank: todos.length + 1,
      timeSpent: 0,
      deferCount: 0,
      timeBlocks: [],
      createdDate: new Date().toISOString(),
      completedDate: null
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(t => t.id === id ? {
      ...t,
      completed: !t.completed,
      completedDate: !t.completed ? new Date().toISOString() : null
    } : t));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const updateTodo = (id, updates) => {
    setTodos(todos.map(t => {
      if (t.id === id) {
        // Logic for deferCount: if dueDate is updated, increment deferCount
        let newDeferCount = t.deferCount;
        if (updates.dueDate && updates.dueDate !== t.dueDate) {
          newDeferCount += 1;
        }
        return { ...t, ...updates, deferCount: newDeferCount };
      }
      return t;
    }));
  }

  const recordTime = (id, seconds) => {
    setTodos(todos.map(t => t.id === id ? { ...t, timeSpent: t.timeSpent + seconds } : t));
  };

  const renderView = () => {
    switch (currentView) {
      case 'list':
        return <ListView todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} onFocus={setActiveFocusTask} />;
      case 'kanban':
        return <KanbanView todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} onFocus={setActiveFocusTask} />;
      case 'eisenhower':
        return <EisenhowerView todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} onFocus={setActiveFocusTask} />;
      case 'calendar':
        return <CalendarView todos={todos} onUpdate={updateTodo} />;
      case 'analytics':
        return <AnalyticsView todos={todos} />;
      default:
        return <ListView todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />;
    }
  }

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex flex-col items-center py-20 px-4 selection:bg-blue-500/30 overflow-x-hidden transition-colors duration-300 pb-32">
      {/* Ambient Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-600/10 dark:bg-blue-600/10 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen transition-all duration-700" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-600/10 dark:bg-purple-600/10 blur-[120px] rounded-full mix-blend-multiply dark:mix-blend-screen transition-all duration-700" />
      </div>

      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle isDark={isDark} toggle={toggleTheme} />
      </div>

      <div className="w-full max-w-4xl relative z-10 text-slate-900 dark:text-slate-100">
        <header className="mb-10 text-center sm:text-left flex flex-col sm:flex-row justify-between items-end gap-6">
          <div>
            <time className="text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2 block tracking-wider uppercase">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </time>
            <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight transition-colors">
              My Focus Hub
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-lg transition-colors">
              {todos.filter(t => !t.completed).length} active goals to crush.
            </p>
          </div>

          <div className="flex gap-4">
            {/* Summary Mini Stats */}
            <div className="hidden md:flex flex-col items-end">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Focus</span>
              <span className="text-2xl font-bold text-blue-500">
                {Math.floor(todos.reduce((acc, t) => acc + t.timeSpent, 0) / 60)}m
              </span>
            </div>
          </div>
        </header>

        <div className="mb-8 max-w-2xl mx-auto sm:mx-0">
          <AddTodo onAdd={addTodo} todos={todos} />
        </div>

        <ViewToggle currentView={currentView} onViewChange={setCurrentView} />

        <div className="bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl rounded-3xl p-6 border border-white/20 dark:border-white/5 shadow-xl shadow-slate-200/50 dark:shadow-none min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {activeFocusTask && (
          <FocusTimer
            activeTask={activeFocusTask}
            onTimeUpdate={recordTime}
            onClose={() => setActiveFocusTask(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
