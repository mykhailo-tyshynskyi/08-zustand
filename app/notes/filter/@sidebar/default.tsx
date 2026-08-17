import css from "./SidebarNotes.module.css"
import Link from "next/link";



function SidebarNotes (){
const tags:string[] = ['Todo', 'Work', 'Personal', 'Meeting', 'Shopping'];
    return (
     <div>
        <ul className={css.menuList}>
  {/* список тегів */}
  <li className={css.menuItem}>
    <Link href={`/notes/filter/all`} className={css.menuLink}>
      All notes
    </Link>
  </li>
  {tags.map((tag)=>{
    return(
  <li key={tag} className={css.menuItem}>
    <Link href={`/notes/filter/${tag}`} className={css.menuLink}>
      {tag}
    </Link>
  </li>
    )
  })}
 
  </ul>
     </div>
    )
}

export default SidebarNotes