import { useState, useRef, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { Task } from '../types';
import { cn } from '../utils/cn';

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
  isDragging?: boolean;
}

/**
 * TaskCard 컴포넌트
 * - Task 내용 표시 및 수정
 * - 삭제 기능
 * - 드래그 상태 시각적 피드백
 */
export function TaskCard({ task, onDelete, onUpdate, isDragging = false }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(task.content);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleSave = () => {
    const trimmed = editContent.trim();
    if (trimmed && trimmed !== task.content) {
      onUpdate(task.id, trimmed);
    } else if (!trimmed) {
      setEditContent(task.content);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditContent(task.content);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div
      className={cn(
        'group relative p-3 rounded-lg bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-200',
        isDragging && 'opacity-50 scale-95 shadow-lg'
      )}
    >
      {isEditing ? (
        <textarea
          ref={inputRef}
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          className="w-full p-2 text-sm bg-transparent border border-blue-500 dark:border-blue-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 resize-none"
          rows={3}
        />
      ) : (
        <div
          onClick={() => setIsEditing(true)}
          className="cursor-text text-sm text-gray-900 dark:text-slate-100 break-words min-h-[2rem]"
        >
          {task.content}
        </div>
      )}

      <button
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          onDelete(task.id);
        }}
        onMouseDown={(e) => {
          e.stopPropagation();
        }}
        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 dark:text-red-400 transition-opacity z-10"
        aria-label="Delete task"
      >
        <Trash2 size={14} />
      </button>
    </div>
  );
}

