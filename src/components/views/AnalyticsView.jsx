import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Trophy, Zap, Clock, CheckCircle } from 'lucide-react';
import { format, subDays, isSameDay, startOfDay } from 'date-fns';
import { motion } from 'framer-motion';

export function AnalyticsView({ todos }) {
    const completedTasks = todos.filter(t => t.completed);

    // Calculate completion streaks (simple version)
    const calculateStreak = () => {
        let streak = 0;
        const today = startOfDay(new Date());
        for (let i = 0; i < 30; i++) {
            const day = subDays(today, i);
            if (completedTasks.some(t => t.completedDate && isSameDay(new Date(t.completedDate), day))) {
                streak++;
            } else if (i > 0) {
                break;
            }
        }
        return streak;
    };

    // Data for completion per day (Last 7 days)
    const dailyData = Array.from({ length: 7 }).map((_, i) => {
        const date = subDays(new Date(), 6 - i);
        const count = completedTasks.filter(t => t.completedDate && isSameDay(new Date(t.completedDate), date)).length;
        return {
            name: format(date, 'EEE'),
            count: count,
        };
    });

    // Data for productive hours
    const hourlyStats = Array.from({ length: 24 }).fill(0);
    completedTasks.forEach(t => {
        if (t.completedDate) {
            const hour = new Date(t.completedDate).getHours();
            hourlyStats[hour]++;
        }
    });

    const peakHour = hourlyStats.indexOf(Math.max(...hourlyStats));

    const stats = [
        { label: 'Current Streak', value: `${calculateStreak()} days`, icon: Zap, color: 'text-amber-500 bg-amber-500/10' },
        { label: 'Total Completed', value: completedTasks.length, icon: CheckCircle, color: 'text-emerald-500 bg-emerald-500/10' },
        { label: 'Peak Productivity', value: `${peakHour}:00`, icon: Clock, color: 'text-blue-500 bg-blue-500/10' },
        { label: 'Task Velocity', value: `${Math.round(completedTasks.length / 7)} / week`, icon: Trophy, color: 'text-purple-500 bg-purple-500/10' },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-white/5">
                        <div className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center ${stat.color}`}>
                            <stat.icon size={20} />
                        </div>
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{stat.label}</p>
                        <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-white/5">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-widest">Tasks Completed (7 Days)</h3>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={dailyData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.1} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} dy={10} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                                    {dailyData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 6 ? '#3b82f6' : '#94a3b8'} fillOpacity={0.8} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800/50 p-6 rounded-3xl border border-slate-100 dark:border-white/5">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-widest">Time Spent focus</h3>
                    <div className="flex flex-col items-center justify-center h-[250px] text-center">
                        <p className="text-slate-500 text-sm max-w-[200px]">Focus sessions and time blocking data will populate here as you use the app.</p>
                        <div className="mt-4 w-full max-w-[150px] h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '60%' }}
                                className="h-full bg-blue-500"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
