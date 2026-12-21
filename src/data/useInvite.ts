import { createContext, useContext } from 'react';
import { INVITE_DATA, type InviteData } from './invite';

export type InviteLang = 'en' | 'mr';

export interface InviteContextValue {
  data: InviteData;
  lang: InviteLang;
  setLang: (lang: InviteLang) => void;
}

export const InviteContext = createContext<InviteContextValue>({
  data: INVITE_DATA,
  lang: 'en',
  setLang: () => {},
});

export function useInvite(): InviteData {
  return useContext(InviteContext).data;
}

export function useInviteLang() {
  const { lang, setLang } = useContext(InviteContext);
  return { lang, setLang };
}
