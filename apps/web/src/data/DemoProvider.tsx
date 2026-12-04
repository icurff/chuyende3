import { createContext, useContext, useState, type ReactNode } from 'react';
import {
  databaseSchema,
  execute,
  type Command,
  type Database,
  type Request,
} from '../domain/model';
import { seed } from '../domain/seed';
export const STORAGE_KEY = 'antam.healthcare.concept.v1';
function readDatabase(): Database {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== null) return databaseSchema.parse(JSON.parse(raw));
  const initial = seed();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}
type DemoContext = {
  db: Database | null;
  error: string;
  run: (command: Command) => Request;
  reset: () => void;
  reload: () => void;
};
const Context = createContext<DemoContext | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<{ db: Database | null; error: string }>(() => {
    try {
      return { db: readDatabase(), error: '' };
    } catch {
      return {
        db: null,
        error:
          'Không đọc được dữ liệu demo. Dữ liệu chưa bị đặt lại. Hãy kiểm tra bộ nhớ hoặc chủ động khôi phục mẫu.',
      };
    }
  });
  const reload = () => {
    try {
      setState({ db: readDatabase(), error: '' });
    } catch {
      setState({
        db: null,
        error: 'Dữ liệu demo không hợp lệ hoặc không thể đọc. Các thao tác đã được khóa.',
      });
    }
  };
  const run = (command: Command) => {
    let current: Database;
    try {
      current = readDatabase();
    } catch {
      setState({ db: null, error: 'Không đọc được dữ liệu hiện hành. Các thao tác đã được khóa.' });
      throw Error('Không đọc được dữ liệu demo.');
    }
    const result = execute(current, command);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(result.db));
    } catch {
      throw Error(
        'Chưa lưu được thay đổi. Hãy kiểm tra quyền hoặc dung lượng bộ nhớ, rồi thử lại.',
      );
    }
    try {
      const persisted = readDatabase();
      const request = persisted.requests.find((r) => r.id === result.request.id);
      if (!request) throw Error();
      setState({ db: persisted, error: '' });
      return request;
    } catch {
      setState({
        db: null,
        error: 'Chưa xác định kết quả ghi dữ liệu. Hãy đọc lại trước khi thử thao tác mới.',
      });
      throw Error('Chưa xác định kết quả lưu. Hãy đọc lại dữ liệu.');
    }
  };
  const reset = () => {
    try {
      const db = seed();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
      setState({ db, error: '' });
    } catch {
      setState({
        db: null,
        error: 'Không thể khôi phục dữ liệu mẫu. Hãy kiểm tra bộ nhớ trình duyệt.',
      });
    }
  };
  return <Context.Provider value={{ ...state, run, reset, reload }}>{children}</Context.Provider>;
}
export function useDemo() {
  const ctx = useContext(Context);
  if (!ctx) throw Error('Missing DemoProvider');
  return ctx;
}
