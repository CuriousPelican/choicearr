import axios from "axios";


export default function Register(){
    return(<>
    <form onSubmit={handleRegistration}>
     <input type="text" name="prenom" placeholder="name"/>
     <input type="text" name="nom" placeholder="lastname"/>
     <input type="text" name="email" placeholder="Email"/>
     <input type="password" name="password" placeholder="Password"/>
     <button type="submit">Register</button>
   </form>
    </>)
}

function handleRegistration(event){
    event.preventDefault();
    const formData=new FormData(event.target)
    console.log(formData)
    const data = Object.fromEntries(formData.entries());
    axios
    .post("http://localhost:8000/users/new",
        {lastname:data.nom,
         email:data.email,
         firstname:data.prenom,
         hashedpassword: data.password
        },{headers: {
              "Content-Type": "application/json"
            }}
    )
    .then((response) => {
        return(<p>Registered succesfully</p>)})
    .catch(function(error){
        console.log({lastname:data.nom,
            email:data.email,
            name:data.prenom,
            hashedpassword: data.password
           });
        console.log(error)
    })
}