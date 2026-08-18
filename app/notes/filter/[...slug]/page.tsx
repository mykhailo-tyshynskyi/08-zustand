import { fetchNotes } from "@/lib/api";
import type { Metadata } from "next";



import NotesClient from "./Notes.client";
import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";

type Props = {
  params: Promise<{ slug: string[] }>;
};

export async function generateMetadata ({params}:Props):Promise<Metadata> {
const { slug } = await params;

const tag: string | null = slug[0] === "all" ? "All" : slug[0];
return {
  title:`Notes - ${tag}`,
  description:`Browse notes tagged with ${tag}. NotesHUB allows you to filter your notes based on specific tags.`,
  openGraph: {
    title: `Notes - ${tag}`,
    description: `Browse notes tagged with ${tag}. NotesHUB allows you to filter your notes based on specific tags.`,
    url: `https://notehub.com/notes/filter/${tag}`,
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


async function Notes({ params }: Props) {
  const { slug } = await params;

  const tag: string | null = slug[0] === "all" ? null : slug[0];

  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["notes", "", 1, tag],
    queryFn: () => fetchNotes("", 1, tag),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}

export default Notes;
