import { useEffect, useRef, useState } from 'react';
import { FileText } from 'lucide-react';
import { explainError, openLabWindow } from '../staffApi';
import type { Entry } from '../types';
import { Notice } from '../ui';

/** Keep private attachments accessible when the browser blocks a new tab. */
export function LabFileButton({ entry, label = 'Mở tệp' }: { entry: Entry; label?: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fallback, setFallback] = useState('');
  const generation = useRef(0);

  useEffect(() => {
    generation.current++;
    setFallback('');
    setError('');
    setBusy(false);
    return () => {
      generation.current++;
    };
  }, [entry.id, entry.revision]);

  useEffect(() => {
    if (!fallback) return;
    // Storage URLs and local blobs expire after 60 seconds; hide the link sooner.
    const timer = window.setTimeout(() => setFallback(''), 45_000);
    return () => window.clearTimeout(timer);
  }, [fallback]);

  async function open() {
    if (busy) return;
    const current = generation.current;
    setBusy(true);
    setError('');
    setFallback('');
    try {
      const url = await openLabWindow(entry);
      if (current === generation.current) setFallback(url ?? '');
    } catch (err) {
      if (current === generation.current) setError(explainError(err));
    } finally {
      if (current === generation.current) setBusy(false);
    }
  }

  return (
    <div className="lab-file-action">
      <button className="button secondary" disabled={busy} onClick={() => void open()}>
        <FileText size={15} /> {busy ? 'Đang mở tệp…' : label}
      </button>
      {fallback && (
        <div role="status">
          <p>Chưa mở được tab mới. Bạn có thể mở tệp trong tab hiện tại.</p>
          <a
            className="button secondary"
            href={fallback}
            target="_self"
            referrerPolicy="no-referrer"
          >
            Xem tệp trong tab hiện tại
          </a>
          <p className="muted small">
            Liên kết tạm có hiệu lực ngắn. Nếu hết hạn, bấm Mở tệp để lấy liên kết mới.
          </p>
        </div>
      )}
      <Notice error>{error}</Notice>
    </div>
  );
}
