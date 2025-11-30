import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useDroppable } from '@dnd-kit/core';
import { SortableTaskCard } from './SortableTaskCard';
import { Task, ColumnStatus } from '../types';
import { cn } from '../utils/cn';

interface ColumnProps {
  columnId: ColumnStatus;
  title: string;
  tasks: Task[];
  onAddTask: (content: string) => void;
  onDeleteTask: (id: string) => void;
  onUpdateTask: (id: string, content: string) => void;
}

/**
 * Column 컴포넌트
 * - 컬럼별 Task 리스트 표시
 * - Task 추가 기능 (인라인 입력)
 * - 드래그 앤 드롭 지원
 */
export function Column({
  columnId,
  title,
  tasks,
  onAddTask,
  onDeleteTask,
  onUpdateTask,
}: ColumnProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [newTaskContent, setNewTaskContent] = useState('');
  
  const { setNodeRef } = useDroppable({
    id: columnId,
    data: {
      type: 'column',
    },
  });

  const handleAddTask = () => {
    const trimmed = newTaskContent.trim();
    if (trimmed) {
      onAddTask(trimmed);
      setNewTaskContent('');
    }
    setIsAdding(false);
  };

  const handleCancel = () => {
    setNewTaskContent('');
    setIsAdding(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddTask();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div
      ref={setNodeRef}
      className="flex flex-col h-full min-h-[400px] md:min-h-0 bg-gray-100 dark:bg-slate-800/50 rounded-lg p-4"
    >
      <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-slate-200">
        {title}
      </h2>

      <div className="flex-1 space-y-3 overflow-y-auto min-h-0">
        {tasks.map((task) => (
          <SortableTaskCard
            key={task.id}
            task={task}
            onDelete={onDeleteTask}
            onUpdate={onUpdateTask}
          />
        ))}
      </div>

      {isAdding ? (
        <div className="mt-3">
          <textarea
            value={newTaskContent}
            onChange={(e) => setNewTaskContent(e.target.value)}
            onBlur={handleAddTask}
            onKeyDown={handleKeyDown}
            className="w-full p-2 text-sm bg-white dark:bg-slate-700 border border-blue-500 dark:border-blue-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 resize-none"
            placeholder="Enter task content..."
            rows={3}
            autoFocus
          />
        </div>
      ) : (
        <button
          onClick={() => setIsAdding(true)}
          className="mt-3 flex items-center justify-center gap-2 p-2 text-sm text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-200 hover:bg-gray-200 dark:hover:bg-slate-700 rounded transition-colors"
        >
          <Plus size={16} />
          <span>Add Task</span>
        </button>
      )}
    </div>
  );
}

