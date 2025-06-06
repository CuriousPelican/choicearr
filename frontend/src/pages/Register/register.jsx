import axios from "axios";

import {Link, Routes, Route, useNavigate} from 'react-router-dom';
import React from "react";




export default function Register() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-8 space-y-6">
        <h2 className="text-3xl font-bold text-center text-gray-800">Register</h2>
        <form onSubmit={handleRegistration} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
            <input
              type="text"
              name="prenom"
              placeholder="First name"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
            <input
              type="text"
              name="nom"
              placeholder="Last name"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="text"
              name="email"
              placeholder="Email"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}

function handleRegistration(event){
    event.preventDefault();
    const formData=new FormData(event.target)
    console.log(formData)
    const data = Object.fromEntries(formData.entries());
    axios
    .post(`${import.meta.env.VITE_BACKEND_URL}/users/new`,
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