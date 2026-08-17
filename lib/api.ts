import type { Note, NoteTag } from "@/types/note";
import axios from "axios";

const apiKey = process.env.NEXT_PUBLIC_NOTEHUB_TOKEN;

const api = axios.create({
  baseURL: "https://notehub-public.goit.study/api",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${apiKey}`,
  },
});

interface GetNoteResponse {
  notes: Note[];
  totalPages: number;
}
//interface Post_Del_NoteResponse {
//  data: Note;
//}

export async function fetchNotes(
  query: string,
  currentPage: number,
  tag: string|null,
) {
  const response = await api.get<GetNoteResponse>("/notes", {
    params: {
      search: query,
      page: currentPage,
      perPage: 12,
      tag: tag,
    },
  });
  const notesData = response.data;
  return {
    notes: notesData.notes,
    totalPages: notesData.totalPages,
  } as GetNoteResponse;
}

export interface CreateNoteData {
  title: string;
  content: string;
  tag: NoteTag;
}

export async function createNote({ title, content, tag }: CreateNoteData) {
  const response = await api.post<Note>("/notes", {
    title: title,
    content: content,
    tag: tag,
  });
  return response.data;
}

export async function deleteNote(noteId: string) {
  const response = await api.delete<Note>(`/notes/${noteId}`);
  return response.data;
}

export async function fetchNoteById(id: string) {
  const response = await api.get<Note>(`/notes/${id}`);
  return response.data;
}
