import { useState } from 'react';
import { Moon, Sun, ChevronDown, ChevronUp, Plus, Trash2, Edit3 } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { cn } from '../utils/cn';

/**
 * Header 컴포넌트
 * - 다크모드 토글 스위치
 * - 앱 제목 표시
 * - 사용법 가이드 (아코디언)
 */
export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  return (
    <header className="sticky top-0 z-10 bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-700 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-slate-100">
            Sean J Kim Kanban Board
          </h1>
          
          <button
            onClick={toggleTheme}
            className={cn(
              'p-2 rounded-lg transition-colors',
              'hover:bg-gray-100 dark:hover:bg-slate-800',
              'text-gray-700 dark:text-slate-300'
            )}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* 사용법 가이드 아코디언 */}
        <div className="border-t border-gray-200 dark:border-slate-700 pt-2">
          <button
            onClick={() => setIsGuideOpen(!isGuideOpen)}
            className="w-full flex items-center justify-between py-2 text-sm text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-slate-200 transition-colors"
          >
            <span className="font-medium">사용법 가이드</span>
            {isGuideOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>

          {isGuideOpen && (
            <div className="pb-4 pt-2 space-y-3 text-sm text-gray-700 dark:text-slate-300">
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Plus size={16} className="mt-0.5 text-blue-500 dark:text-blue-400 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Task 추가:</span> 각 컬럼 하단의 <span className="font-mono bg-gray-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">+ Add Task</span> 버튼을 클릭하여 새 Task를 추가하세요.
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Edit3 size={16} className="mt-0.5 text-green-500 dark:text-green-400 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Task 수정:</span> Task 카드의 텍스트를 클릭하면 수정 모드로 전환됩니다. Enter로 저장, Esc로 취소할 수 있습니다.
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Trash2 size={16} className="mt-0.5 text-red-500 dark:text-red-400 flex-shrink-0" />
                  <div>
                    <span className="font-medium">Task 삭제:</span> Task 카드에 마우스를 올리면 우측 상단에 휴지통 아이콘이 나타납니다. 클릭하여 삭제하세요.
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="mt-0.5 w-4 h-4 flex-shrink-0 flex items-center justify-center">
                    <span className="text-xs">↕</span>
                  </div>
                  <div>
                    <span className="font-medium">드래그 앤 드롭:</span> Task 카드를 드래그하여 같은 컬럼 내에서 순서를 변경하거나, 다른 컬럼으로 이동할 수 있습니다.
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Moon size={16} className="mt-0.5 text-purple-500 dark:text-purple-400 flex-shrink-0" />
                  <div>
                    <span className="font-medium">다크모드:</span> 우측 상단의 아이콘을 클릭하여 라이트/다크 모드를 전환할 수 있습니다. 설정은 자동으로 저장됩니다.
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-200 dark:border-slate-700 text-xs text-gray-500 dark:text-slate-500">
                  💡 <span className="font-medium">팁:</span> 모든 데이터는 브라우저의 로컬 스토리지에 자동으로 저장되어 새로고침 후에도 유지됩니다.
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

