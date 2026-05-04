import { useEffect, useMemo, useState } from 'react';
import './App.css';

function App() {
  const apiBaseUrl = useMemo(() => (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, ''), []);
  const [health, setHealth] = useState({ status: 'idle' });

  useEffect(() => {
    const run = async () => {
      if (!apiBaseUrl) {
        setHealth({ status: 'missing_env' });
        return;
      }
      setHealth({ status: 'loading' });
      try {
        const res = await fetch(`${apiBaseUrl}/health`, { credentials: 'include' });
        const json = await res.json().catch(() => ({}));
        setHealth({ status: res.ok ? 'ok' : 'error', code: res.status, body: json });
      } catch (e) {
        setHealth({ status: 'error', error: String(e) });
      }
    };
    run();
  }, [apiBaseUrl]);

  return (
    <>
      <section id="center">
        <div>
          <h1>Njangui client</h1>
          <p>
            API base URL: <code>{apiBaseUrl || 'VITE_API_URL not set'}</code>
          </p>
          <p>
            Health:{' '}
            <code>
              {health.status}
              {health.code ? ` (${health.code})` : ''}
            </code>
          </p>
          {health.status === 'missing_env' ? (
            <p>
              Create <code>client/.env.local</code> with <code>VITE_API_URL</code> (see{' '}
              <code>client/.env.example</code>).
            </p>
          ) : null}
          {health.status === 'error' ? (
            <pre style={{ whiteSpace: 'pre-wrap', textAlign: 'left' }}>
              {health.error ?? JSON.stringify(health.body, null, 2)}
            </pre>
          ) : null}
        </div>
      </section>
    </>
  );
}

export default App;
