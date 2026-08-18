
import type { Metadata } from "next"
import css from "@/app/Home.module.css"

export const metadata: Metadata = {
 title: "404 - Page not found | NoteHub",
 description: "Sorry, the page you are looking for does not exist.",
  openGraph: {
    title: "NoteHUB",
    description: "Sorry, the page you are looking for does not exist.",
    url: "https://notehub.com/",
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

function NotFound (){
    return(
        <>
    <h1 className={css.title}>404 - Page not found</h1>
<p className={css.description}>Sorry, the page you are looking for does not exist.</p>
</>
    )
}

export default NotFound