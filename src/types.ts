/**
 * 칸반 보드의 핵심 데이터 모델 정의
 */

export type ColumnStatus = 'todo' | 'in-progress' | 'done';

export interface Task {
  id: string;
  content: string;
  columnId: ColumnStatus;
  createdAt: number;
  updatedAt: number;
}

export interface Column {
  id: ColumnStatus;
  title: string;
}

export type Id = string;
