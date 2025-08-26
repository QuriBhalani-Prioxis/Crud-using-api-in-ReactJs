"use client";

import { Provider } from "react-redux";
import { store } from "@/lib/store";
import { useEffect } from "react";
import { loadContacts } from "@/features/contactsSlice";

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    try {
      const raw = localStorage.getItem("contacts");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          store.dispatch(loadContacts(parsed));
        }
      }
    } catch {}

    const unsubscribe = store.subscribe(() => {
      const state = store.getState();
      try {
        localStorage.setItem("contacts", JSON.stringify(state.contacts.items));
      } catch {}
    });

    return unsubscribe;
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
