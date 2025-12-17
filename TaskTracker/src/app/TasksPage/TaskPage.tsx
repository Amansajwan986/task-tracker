import { Header } from '@/components/layout/Header';
import { DeleteConfirmModal } from '@/components/popups/delete';
import { FilterBar } from '@/components/tasks/FilterBar';
import { StatsSection } from '@/components/tasks/StatsSection';
import { Task } from '@/components/tasks/TaskCard';
import { TaskModal } from '@/components/tasks/TaskModal';
import { TasksList } from '@/components/tasks/TasksList';
import { useAuth } from '@/context/AuthContext';
import React, { useState, useEffect } from 'react';

interface TasksPageProps {
  onLogout: () => void;
}

export function TasksPage({ onLogout }: TasksPageProps) {
  const { logout } = useAuth() as any;
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filter, setFilter] = useState('all');
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  useEffect(() => {
    const sampleTasks: Task[] = [
      {
        id: 1,
        title: 'Setup Project',
        description: 'Initialize the React and .NET project structure',
        status: 'Done',
        createdDate: new Date('2024-12-15').toISOString()
      },
      {
        id: 2,
        title: 'Build Authentication',
        description: 'Implement login and logout functionality',
        status: 'In Progress',
        createdDate: new Date('2024-12-16').toISOString()
      },
      {
        id: 3,
        title: 'Create Task API',
        description: 'Build REST APIs for CRUD operations',
        status: 'To-Do',
        createdDate: new Date().toISOString()
      }
    ];
    setTasks(sampleTasks);
  }, []);

  const handleLogout = () => {
    logout();
    onLogout();
  };

  const addTask = (task: Partial<Task>) => {
    const newTask: Task = {
      ...task as Task,
      id: Date.now(),
      createdDate: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
  };

  const updateTask = (updatedTask: Partial<Task>) => {
    setTasks(tasks.map(t => t.id === updatedTask.id ? { ...t, ...updatedTask } : t));
  };

  const deleteTask = (id: number) => {
    const taskToDelete = tasks.find(t => t.id === id);
    if (taskToDelete) {
      setDeletingTask(taskToDelete);
    }
  };

  const confirmDelete = () => {
    if (deletingTask) {
      setTasks(tasks.filter(t => t.id !== deletingTask.id));
      setDeletingTask(null);
    }
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const openAddModal = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    return task.status === filter;
  });

  return (
    <div className="min-h-screen">
      <Header onLogout={handleLogout} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsSection tasks={tasks} />
        
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          onAddTask={openAddModal}
        />

        <TasksList
          tasks={filteredTasks}
          onEdit={openEditModal}
          onDelete={deleteTask}
        />
      </main>

      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={() => setShowModal(false)}
          onSave={(task) => {
            if (editingTask) {
              updateTask(task);
            } else {
              addTask(task);
            }
            setShowModal(false);
          }}
        />
      )}

      {deletingTask && (
        <DeleteConfirmModal
          taskTitle={deletingTask.title}
          onConfirm={confirmDelete}
          onCancel={() => setDeletingTask(null)}
        />
      )}
    </div>
  );
}