import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';

function Details() {

    const[data,setData]=useState({})

    const params=useParams();
    const navigate=useNavigate();

    async function getData(){
        try{
            let res=await axios.get(`http://localhost:3000/doctors/${params.id}`);
            setData(res.data);
        }
        catch(err){
            alert("something went wrong....")
        }
    }
    async function deleteDoctor(){
        try{
            let res=await axios.delete(`http://localhost:3000/doctors/${params.id}`)
            console.log(res);
            alert("deleted....");
            navigate(-1);
        }
        catch(err){
            alert("some went wrong ....");
        }
    }

    useEffect(()=>{
        getData();
    },[])
  return (
    <div>
        <h1>details</h1>
        <h1>{data.name}</h1>
        <h1>{data.email}</h1>
        <h1>{data.spec}</h1>
        <h1>{data.gender}</h1>
        <h1>{data.age}</h1>
        <h1>{data.salary}</h1>
        <button onClick={deleteDoctor}>Delete</button>
        <button onClick={()=>navigate(`/edit/${params.id}`)}>Edit</button>
    </div>
  )
}

export default Details
