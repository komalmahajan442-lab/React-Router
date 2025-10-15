import React from 'react'
import { useLoaderData } from 'react-router-dom'

function Github() {
    const data=useLoaderData();
    console.log(data)
    return (
       <h1 className='text-3xl bg-gray-700 m-4 p-4 text-white text-center'>Github Repository Link : <br/> {data.repos_url} </h1> 
    )
}

export default Github

export   const githubLoaderInfo=async()=>{
let response=await fetch("https://api.github.com/users/komalmahajan442-lab");
console.log(response.data);
return response.json();
}