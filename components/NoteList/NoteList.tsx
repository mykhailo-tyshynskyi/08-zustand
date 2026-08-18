import css from "./NoteList.module.css";
import type { Note } from "../../types/note";
import { Spin } from "antd";
import { useState } from "react";
interface NoteListProps {
  notes: Note[];
}
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "@/lib/api";
import Link from "next/link";

export default function NoteList({ notes }: NoteListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const queryClient = useQueryClient();
  const deleteNoteM = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      console.log("Deleted");
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
    onError: (error) => {
      console.log(error);
    },
  });

  const handleDelete = (id: string) => {
    setDeletingId(id);
    deleteNoteM.mutate(id);
      };

  return (
    <ul className={css.list}>
      {notes.map((note) => {
        return (
          <Spin
            key={note.id}
            spinning={deleteNoteM.isPending && deletingId === note.id}
          >
            <li className={css.listItem}>
              <h2 className={css.title}>{note.title}</h2>
              <p className={css.content}>{note.content}</p>
              <div className={css.footer}>
                <span className={css.tag}>{note.tag}</span>
                <Link href={`/notes/${note.id}`}>View details</Link>
                <button
                  className={css.button}
                  onClick={() => handleDelete(note.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          </Spin>
        );
      })}
    </ul>
  );
}
