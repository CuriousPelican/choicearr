import axios from "axios";
import bcrypt from 'bcryptjs'

const salt= "$2a$10$CwTycUXWue0Thq9StjUM0u"
export default function Login(){
    return(<><form onSubmit={handleLogin}>
     <input type="text" name="prenom" placeholder="prenom" />
     <input type="password" name="password" placeholder="Password" />
     <button type="submit">Login</button>
   </form></>)
}


async function handleLogin(event){
    event.preventDefault();
    const formData=new FormData(event.target)
    
    const data = Object.fromEntries(formData.entries());
    const user= await axios
    .get(`http://localhost:8000/users/login/${data.prenom}`)
    .catch(error=>console.log(error,"User is not in database"))

    if (data.prenom===user.data.users[0].firstname && bcrypt.hashSync(data.password,salt)==user.data.users[0].hashedpassword){
        console.log("Connexion succesful")
        const cookie=(user.data.users[0].id)
        return (cookie)
    }
    else{
        console.log("Connection refused")
    }
}