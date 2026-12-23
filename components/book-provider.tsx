"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { BookDialog } from "@/components/book-dialog";

type Ctx = { openId: string | null; open: (id: string, from: HTMLElement | null) => void };
const BookContext = createContext<Ctx>({ openId: null, open: () => {} });

export const useBooks = () => useContext(BookContext);

export function BookProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<{ id: string; from: HTMLElement | null } | null>(null);
  const open = useCallback((id: string, from: HTMLElement | null) => setState({ id, from }), []);
  const close = useCallback(() => setState(null), []);
  const select = useCallback((id: string) => setState({ id, from: null }), []);
  const value = useMemo(() => ({ openId: state?.id ?? null, open }), [state?.id, open]);

  return (
    <BookContext value={value}>
      {children}
      {state && <BookDialog id={state.id} from={state.from} onSelect={select} onClose={close} />}
    </BookContext>
  );
}
