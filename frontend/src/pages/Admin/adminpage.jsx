import getFilms from "./getfilms.js"
import { updateFilm } from "./update.js"

export default function AdminPage(){
    const update= updateFilm()
    return(<><p>Admin page</p>
    <button onClick={update}> Update films</button>
    </>)
}

