"use client";
import { fetchNotes } from "@/lib/api";
import css from "./NotesPage.module.css";
import NoteList from "@/components/NoteList/NoteList";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { useState } from "react";
import Pagination from "@/components/Pagination/Pagination";
import Modal from "@/components/Modal/Modal";
import NoteForm from "@/components/NoteForm/NoteForm";
import SearchBox from "@/components/SearchBox/SearchBox";
import { useDebouncedCallback } from "use-debounce";
import { Spin } from "antd";
import { useRouter } from 'next/navigation';

interface NotesClientProps {
  tag: string | null;
}

function NotesClient({tag}: NotesClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const router = useRouter()

  const handleCreateClick = () => {
    router.push('/notes/action/create')
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState("");

  const [inputValue, setInputValue] = useState("");

  //==============================================================
  const { data, isError, isLoading, isSuccess, isFetching } = useQuery({
    queryKey: ["notes", query, currentPage, tag],
    queryFn: () => fetchNotes(query, currentPage, tag),
    placeholderData: keepPreviousData,
    refetchOnMount: false,
  });

  //==============================================================

  const handleSearch = useDebouncedCallback((value: string) => {
    setQuery(value);
    setCurrentPage(1);
  }, 1000);

  //==============================================================
  const handleInputChange = (value: string) => {
    setInputValue(value);
    handleSearch(value);
  };

  const totalPages = data?.totalPages ?? 0;

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        {<SearchBox value={inputValue} onSearch={handleInputChange} />}
        {isSuccess && totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        {
          <button onClick={handleCreateClick} className={css.button}>
            Create note +
          </button>
        }
      </header>
      {isError && <p>Something went wrong!</p>}
      <Spin spinning={isLoading || isFetching}>
        {isSuccess && data.notes.length === 0 && (
          <p>Nothing was found on this request</p>
        )}
        {isSuccess && data.notes.length > 0 && (
          <NoteList notes={data.notes ?? []} />
        )}
      </Spin>

      {isModalOpen && (
        <Modal
          onClose={() => {
            setIsModalOpen(false);
          }}
        >
          {
            <NoteForm
           
            />
          }
        </Modal>
      )}
    </div>
  );
}

export default NotesClient;
