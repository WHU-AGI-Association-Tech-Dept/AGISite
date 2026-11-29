'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const sessionKey = 'agi-demo-member-v1';
const MemberContext = createContext<{ name: string | null; ready: boolean; signIn: (name: string) => void; signOut: () => void } | null>(null);

export function MemberProvider({ children }: { children: ReactNode }) {
  const [name, setName] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try { setName(sessionStorage.getItem(sessionKey)?.slice(0, 24) || null); } catch { /* The preview also works without browser storage. */ }
    setReady(true);
  }, []);
  function signIn(value: string) {
    const name = value.trim().slice(0, 24) || '体验成员';
    try { sessionStorage.setItem(sessionKey, name); } catch { /* Keep this session in memory when storage is unavailable. */ }
    setName(name);
  }
  function signOut() {
    try { sessionStorage.removeItem(sessionKey); } catch { /* Clear in-memory state as well. */ }
    setName(null);
  }
  return <MemberContext.Provider value={{ name, ready, signIn, signOut }}>{children}</MemberContext.Provider>;
}

export function useMember() {
  const context = useContext(MemberContext);
  if (!context) throw new Error('MemberProvider is required');
  return context;
}
