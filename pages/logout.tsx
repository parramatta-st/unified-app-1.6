import { useEffect } from 'react';

export default function LogoutPage(){
  useEffect(() => {
    (async () => {
      try { await fetch('/api/logout', { method:'POST' }); } catch {}
      try { localStorage.removeItem('st_tutor'); localStorage.removeItem('st_campus'); } catch {}
      window.location.href = '/login';
    })();
  }, []);
  return null;
}
