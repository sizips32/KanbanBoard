import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useState } from 'react';
import { Column } from './Column';
import { TaskCard } from './TaskCard';
import { useKanban } from '../hooks/useKanban';
import { ColumnStatus, Task } from '../types';

const COLUMNS: Array<{ id: ColumnStatus; title: string }> = [
  { id: 'todo', title: 'To Do' },
  { id: 'in-progress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
];

/**
 * KanbanBoard 메인 컨테이너 컴포넌트
 * - 드래그 앤 드롭 컨텍스트 제공
 * - 컬럼 레이아웃 관리
 * - Task 이동 로직 처리
 */
export function KanbanBoard() {
  const { tasks, addTask, deleteTask, updateTask, moveTask, reorderTask, getTasksByColumn } = useKanban();
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = tasks.find((t) => t.id === active.id);
    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);

    if (!over) return;

    const taskId = active.id as string;
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    const overData = over.data.current;

    // 컬럼으로 드롭한 경우
    if (overData?.type === 'column') {
      const targetColumnId = over.id as ColumnStatus;
      if (targetColumnId !== task.columnId) {
        moveTask(taskId, targetColumnId);
      }
      return;
    }

    // Task 위에 드롭한 경우
    if (overData?.type === 'task') {
      const overTask = overData.task as Task;
      
      // 같은 컬럼 내에서 순서 변경
      if (overTask.columnId === task.columnId) {
        const columnTasks = getTasksByColumn(task.columnId);
        const oldIndex = columnTasks.findIndex((t) => t.id === taskId);
        const newIndex = columnTasks.findIndex((t) => t.id === overTask.id);
        
        if (oldIndex !== newIndex && newIndex !== -1) {
          reorderTask(taskId, newIndex);
        }
      } else {
        // 다른 컬럼으로 이동
        const targetColumnTasks = getTasksByColumn(overTask.columnId);
        const targetIndex = targetColumnTasks.findIndex((t) => t.id === overTask.id);
        moveTask(taskId, overTask.columnId, targetIndex);
      }
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full p-4 overflow-y-auto md:overflow-hidden">
        {COLUMNS.map((column) => {
          const columnTasks = getTasksByColumn(column.id);
          return (
            <SortableContext
              key={column.id}
              items={columnTasks.map((t) => t.id)}
              strategy={verticalListSortingStrategy}
            >
              <Column
                columnId={column.id}
                title={column.title}
                tasks={columnTasks}
                onAddTask={(content) => addTask(content, column.id)}
                onDeleteTask={deleteTask}
                onUpdateTask={(id, content) => updateTask(id, { content })}
              />
            </SortableContext>
          );
        })}
      </div>

      <DragOverlay>
        {activeTask ? (
          <div className="opacity-90 rotate-2">
            <TaskCard
              task={activeTask}
              onDelete={() => {}}
              onUpdate={() => {}}
              isDragging={true}
            />
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

