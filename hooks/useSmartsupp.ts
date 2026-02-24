/* eslint-disable @typescript-eslint/no-explicit-any */
export function useSmartsupp() {
  const openChat = () => {
    if (typeof window !== 'undefined' && (window as any).smartsupp) {
      (window as any).smartsupp('chat:open');
    }
  };

  return { openChat };
}
