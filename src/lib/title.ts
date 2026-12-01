import { useEffect } from 'react';

export function useTitle(title: string): void {
  useEffect(() => {
    document.title = title ? `${title} · ADIAI` : 'ADIAI · I, AI and Ādi';
  }, [title]);
}
