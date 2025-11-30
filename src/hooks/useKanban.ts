import { useState, useEffect, useCallback } from 'react';
import { Task, ColumnStatus } from '../types';

const STORAGE_KEY = 'kanban-tasks';

/**
 * 칸반 보드 상태 관리 훅
 * - Task CRUD 작업
 * - localStorage 동기화
 * - 컬럼별 Task 필터링
 */
export function useKanban() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load tasks from localStorage:', error);
    }
    return [];
  });

  // localStorage에 저장
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Failed to save tasks to localStorage:', error);
    }
  }, [tasks]);

  const addTask = useCallback((content: string, columnId: ColumnStatus = 'todo') => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      content,
      columnId,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setTasks((prev) => [...prev, newTask]);
    return newTask.id;
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const updateTask = useCallback((id: string, updates: Partial<Pick<Task, 'content' | 'columnId'>>) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, ...updates, updatedAt: Date.now() }
          : task
      )
    );
  }, []);

  const moveTask = useCallback((taskId: string, newColumnId: ColumnStatus, newIndex?: number) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === taskId);
      if (!task) return prev;

      const filtered = prev.filter((t) => t.id !== taskId);
      const newTask = { ...task, columnId: newColumnId, updatedAt: Date.now() };

      if (newIndex !== undefined && newIndex >= 0) {
        const columnTasks = filtered.filter((t) => t.columnId === newColumnId);
        const beforeTasks = columnTasks.slice(0, newIndex);
        const afterTasks = columnTasks.slice(newIndex);
        return [
          ...filtered.filter((t) => t.columnId !== newColumnId),
          ...beforeTasks,
          newTask,
          ...afterTasks,
        ];
      }

      // newIndex가 없으면 해당 컬럼의 끝에 추가
      return [...filtered, newTask];
    });
  }, []);

  const reorderTask = useCallback((taskId: string, newIndex: number) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === taskId);
      if (!task) return prev;

      const columnTasks = prev.filter((t) => t.columnId === task.columnId);
      const oldIndex = columnTasks.findIndex((t) => t.id === taskId);
      
      if (oldIndex === newIndex) return prev;

      const filtered = prev.filter((t) => t.id !== taskId);
      const otherColumnTasks = filtered.filter((t) => t.columnId !== task.columnId);
      const sameColumnTasks = filtered.filter((t) => t.columnId === task.columnId);
      
      const beforeTasks = sameColumnTasks.slice(0, newIndex);
      const afterTasks = sameColumnTasks.slice(newIndex);
      
      return [
        ...otherColumnTasks,
        ...beforeTasks,
        task,
        ...afterTasks,
      ];
    });
  }, []);

  const getTasksByColumn = useCallback(
    (columnId: ColumnStatus) => {
      return tasks.filter((task) => task.columnId === columnId);
    },
    [tasks]
  );

  return {
    tasks,
    addTask,
    deleteTask,
    updateTask,
    moveTask,
    reorderTask,
    getTasksByColumn,
  };
}

