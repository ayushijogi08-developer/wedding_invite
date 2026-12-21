import { useState, type ReactNode } from 'react';
import { INVITE_DATA, INVITE_DATA_MR } from './invite';
import { InviteContext, type InviteLang } from './useInvite';

export function InviteProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<InviteLang>('en');
  const data = lang === 'en' ? INVITE_DATA : INVITE_DATA_MR;

  return (
    <InviteContext.Provider value={{ data, lang, setLang }}>
      {children}
    </InviteContext.Provider>
  );
}
