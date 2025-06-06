import React from "react";
import axios from "axios";
import bcrypt from "bcryptjs";

const salt = "$2a$10$CwTycUXWue0Thq9StjUM0u";

export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-8 space-y-6">
        <h2 className="text-3xl font-bold text-center text-gray-800">Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name
            </label>
            <input
              type="text"
              name="prenom"
              placeholder="Enter your first name"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}


async function handleLogin(event){
    event.preventDefault();
    const formData=new FormData(event.target)

    const data = Object.fromEntries(formData.entries());
    const user= await axios
    .get(`${import.meta.env.VITE_BACKEND_URL}/users/login/${data.prenom}`)
    .catch(error=>console.log(error,"User is not in database"))

    if (data.prenom===user.data.users[0].firstname && bcrypt.hashSync(data.password,salt)==user.data.users[0].hashedpassword){
        console.log("Connexion succesful")
        const userId=(user.data.users[0].id)
        window.location.href = '/';
        document.cookie = `userId=${userId}; path=/; SameSite=Lax;`;
    }
    else{
        console.log("Connection refused")
    }
}
