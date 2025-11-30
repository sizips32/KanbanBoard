import { Header } from './components/Header';
import { KanbanBoard } from './components/KanbanBoard';

/**
 * App 메인 컴포넌트
 * - 전체 레이아웃 구성
 * - Header와 KanbanBoard를 포함
 */
function App() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900 flex flex-col">
      <Header />
      <main className="flex-1 overflow-hidden">
        <KanbanBoard />
      </main>
    </div>
  );
}

export default App;
