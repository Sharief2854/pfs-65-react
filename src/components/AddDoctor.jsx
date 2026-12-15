import axios from 'axios';
import React, { useState } from 'react'

function AddDoctor() {
    const[name,setname]=useState("");
    const[email,setemail]=useState("");
    const[password,setpassword]=useState("");
    const[spec,setspec]=useState("");
    const[age,setage]=useState("");
    const[salary,setsalary]=useState("");
    const[gender,setgender]=useState("");

    async function add(event){
        event.preventDefault();
        let doctor={
            name,
            email,
            password,
            spec,
            age,
            salary,
            gender
        }
        // validations
        console.log(doctor);

        try{
            let res=await axios.post("http://localhost:3000/doctors",doctor)
            console.log(res);
            alert("added");
        }
        catch(err){
            alert("something went wrong");
        }
    }

  return (
    <div>
        <h1>Add Doctor form</h1>
        <form onSubmit={add}>
            <input type="text" placeholder='name' onChange={(e)=>setname(e.target.value)}/> <br />
            <input type="email" placeholder='email' onChange={(e)=>setemail(e.target.value)}/> <br />
            <input type="password" placeholder='password' onChange={(e)=>setpassword(e.target.value)}/> <br />
            <input type="text" placeholder='spec' onChange={(e)=>setspec(e.target.value)}/> <br />
            <input type="number" placeholder='age'  onChange={(e)=>setage(e.target.value)}/> <br />
            <input type="number" placeholder='salary' onChange={(e)=>setsalary(e.target.value)}/> <br />
            <select onChange={(e)=>setgender(e.target.value)}>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </select> <br />
            <input type="submit" />
        </form>
    </div>
  )
}

export default AddDoctor
