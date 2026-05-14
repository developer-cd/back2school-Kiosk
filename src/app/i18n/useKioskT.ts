import { createElement, useCallback, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAppSelector } from '../store/hooks';
import { kioskMessagesEn, kioskMessagesEs } from './kioskMessages';

export function useKioskLocale(): 'en-US' | 'es-ES' {
  const language = useAppSelector(s => s.kiosk.language);
  return language === 'es' ? 'es-ES' : 'en-US';
}

function applyVars(s: string, vars?: Record<string, string | number>) {
  if (!vars) return s;
  let out = s;
  for (const [k, v] of Object.entries(vars)) {
    out = out.split(`{{${k}}}`).join(String(v));
  }
  return out;
}

/** Kiosk UI strings: Redux `kiosk.language` selects Spanish vs English. */
export function useKioskT() {
  const language = useAppSelector(s => s.kiosk.language);
  return useCallback(
    (key: string, fallback?: string, vars?: Record<string, string | number>) => {
      let raw: string;
      if (language === 'es') {
        const es = kioskMessagesEs[key];
        if (es) raw = es;
        else raw = kioskMessagesEn[key] ?? kioskMessagesEs[key] ?? fallback ?? key;
      } else {
        raw = kioskMessagesEn[key] ?? kioskMessagesEs[key] ?? fallback ?? key;
      }
      return applyVars(raw, vars);
    },
    [language],
  );
}

/** Layout wrapper: sync `<html lang>` for accessibility and date/number formatting hints. */
export function KioskDocumentLang() {
  const language = useAppSelector(s => s.kiosk.language);
  useEffect(() => {
    document.documentElement.lang = language === 'es' ? 'es' : 'en';
  }, [language]);
  return createElement(Outlet);
}
