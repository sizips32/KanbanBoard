import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { TaskCard } from './TaskCard';
import { Task } from '../types';

interface SortableTaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onUpdate: (id: string, content: string) => void;
}

/**
 * SortableTaskCard 컴포넌트
 * - TaskCard를 드래그 가능하게 만드는 래퍼
 * - @dnd-kit의 useSortable 훅 사용
 */
export function SortableTaskCard({ task, onDelete, onUpdate }: SortableTaskCardProps) {
  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: 'task',
      task,
    },
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing">
        <TaskCard
          task={task}
          onDelete={onDelete}
          onUpdate={onUpdate}
          isDragging={isDragging}
        />
      </div>
    </div>
  );
}

