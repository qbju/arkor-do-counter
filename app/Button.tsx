'use client';
import { useEffect, useState } from 'react';
export default function Button() {
  const [n, setN] = useState<number | null>(null);
  const [err, setErr] = useState('');
  useEffect(() => { fetch('/api/counter').then(r => r.ok ? r.json() : Promise.reject(r.status)).then((j: any) => setN(j.count)).catch(e => setErr(String(e))); }, []);
  const hit = async () => { const r = await fetch('/api/counter', { method: 'POST' }); if (r.ok) setN(((await r.json()) as any).count); else setErr(String(r.status)); };
  return (<div><p style={{fontSize:48,margin:'16px 0'}}>{n ?? '…'}</p><button onClick={hit} style={{fontSize:18,padding:'8px 20px'}}>押す</button>{err && <p style={{color:'crimson'}}>error: {err}</p>}</div>);
}
