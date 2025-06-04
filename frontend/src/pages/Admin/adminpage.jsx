import { updateFilm } from "./update.js"

export default function AdminPage(){
    return(<><p>Admin page</p>
    <button onClick={updateFilm()}> Update films</button>
    </>)
}

