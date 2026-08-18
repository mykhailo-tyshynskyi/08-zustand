'use client'
import css from "./NoteForm.module.css";
import { createNote, type CreateNoteData } from "@/lib/api";
import type { NoteTag, CreateNoteFormValues } from "../../types/note";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { useDraftStore } from "@/lib/store/noteStore";
import { useRouter } from 'next/navigation';

//interface NoteFormProps {
 // onClose: () => void;
//}

export default function NoteForm() {
 const router = useRouter();
  const onClose = ()=>{router.push("/notes/filter/all")}


  const {draft,setDraft,clearDraft} = useDraftStore();

const handleChange = (event:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>)=>{
  const {name, value} = event.target;
  setDraft({...draft,[name]:value})
}

  const queryClient = useQueryClient();
  const createNoteM = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      console.log("Created");
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      clearDraft();
      onClose();

    },
    onError: (error) => {
      console.log(error);
    },
  });

  const handleNoteCreation = (data: CreateNoteData) => {
    createNoteM.mutate(data);
  };

  const handleSubmit = (formData: FormData) => {
    const title = formData.get("title");
    const content = formData.get("content");
    const tag = formData.get("tag");

    if (
      typeof title !== "string" ||
      typeof content !== "string" ||
      typeof tag !== "string"
    ) {
      return;
    }

    const values: CreateNoteFormValues = {
      title,
      content,
      tag: tag as NoteTag,
    };

    console.log(values);

    handleNoteCreation(values);
  };

  return (
    <form className={css.form} action={handleSubmit}>
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input id="title" type="text" name="title" className={css.input} defaultValue={draft.title} onChange={handleChange}/>
      </div>

      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          name="content"
          rows={8}
          className={css.textarea}
          defaultValue={draft.content}
          onChange={handleChange}
        />
      </div>

      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select id="tag" name="tag" className={css.select} value={draft.tag} onChange={handleChange}>
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
          
        </select>
      </div>

      <div className={css.actions}>
        <button type="button" onClick={onClose} className={css.cancelButton}>
          Cancel
        </button>
        <button type="submit" className={css.submitButton} disabled={false}>
          Create note
        </button>
      </div>
    </form>
  );
}
