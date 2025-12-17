import React from 'react';
import { CheckCircle, Clock, ListTodo } from 'lucide-react';
import { StatCard } from '../common/StatCard';
import { Task } from './TaskCard';

interface StatsSectionProps {
  tasks: Task[];
}

export function StatsSection({ tasks }: StatsSectionProps) {
  const statusCounts = {
    'To-Do': tasks.filter(t => t.status === 'To-Do').length,
    'In Progress': tasks.filter(t => t.status === 'In Progress').length,
    'Done': tasks.filter(t => t.status === 'Done').length
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <StatCard
        title="To-Do"
        count={statusCounts['To-Do']}
        icon={<Clock className="w-6 h-6" />}
        color="blue"
      />
      <StatCard
        title="In Progress"
        count={statusCounts['In Progress']}
        icon={<ListTodo className="w-6 h-6" />}
        color="yellow"
      />
      <StatCard
        title="Done"
        count={statusCounts['Done']}
        icon={<CheckCircle className="w-6 h-6" />}
        color="green"
      />
    </div>
  );
}