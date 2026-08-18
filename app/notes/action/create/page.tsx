import type { Metadata } from "next";
import css from "./CreateNote.module.css";
import NoteForm from "@/components/NoteForm/NoteForm";







export const metadata: Metadata = {
  title: "Create New Note | NoteHUB",
  description: "Quickly create a new note in NoteHUB",
  openGraph: {
    title: "Create New Note | NoteHUB",
    description: "Quickly create a new note in NoteHUB",
    url: "https://notehub.com/notes/action/create",
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1536,
        height: 1024,
        alt: "NoteHUB",
      },
    ],
  },
};


function CreateNote() {

   

  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Create note</h1>
        <NoteForm/>
      </div>
    </main>
  );
}

export default CreateNote