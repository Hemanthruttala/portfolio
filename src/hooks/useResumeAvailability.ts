import { useState, useEffect } from 'react';
import siteConfig from '../config/site';

export function useResumeAvailability(): boolean {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const path = siteConfig.resumePath;
    if (!path) {
      setAvailable(false);
      return;
    }

    let cancelled = false;

    fetch(path, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        setAvailable(res.ok && contentType.includes('application/pdf'));
      })
      .catch(() => {
        if (!cancelled) setAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return available;
}
