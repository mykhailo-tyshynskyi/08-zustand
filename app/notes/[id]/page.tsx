import { fetchNoteById } from "@/lib/api";
import type { Metadata } from "next";
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";

import NoteDetailsClient from "./NoteDetails.client";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata ({params}:Props):Promise<Metadata> {
const { id } = await params;
  
const note = await fetchNoteById(id)
  

return {
  title:`${note.title}`,
  description:`${note.content}`,
  openGraph: {
    title: `${note.title}`,
    description: `${note.content}`,
    url: `https://notehub.com/notes/${note.id}`,
    images: [
      {
        url: "https://ac.goit.global/fullstack/react/notehub-og-meta.jpg",
        width: 1536,
        height: 1024,
        alt: "NoteHUB",
      },
    ],
  },
}

}


const NoteDetails = async ({ params }: Props) => {
  const { id } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["note", id],
    queryFn: () => fetchNoteById(id),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoteDetailsClient />
    </HydrationBoundary>
  );
};

export default NoteDetails;
