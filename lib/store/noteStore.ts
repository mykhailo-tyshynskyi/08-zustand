import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CreateNoteFormValues } from "../../types/note";

const initialDraft: CreateNoteFormValues = {
  title: "",
  content: "",
  tag: "Todo",
};

type DraftStore = {
  draft: CreateNoteFormValues;
  setDraft: (note: CreateNoteFormValues) => void;
  clearDraft: () => void;
};

export const useDraftStore = create<DraftStore>()(
  persist(
    (set) => ({
      draft: initialDraft,
      setDraft: (note) => set({ draft: note }),
      clearDraft: () => set({ draft: initialDraft }),
    }),
    {
      name: "note-draft",
      partialize: (state) => ({ draft: state.draft }),
    },
  ),
);
