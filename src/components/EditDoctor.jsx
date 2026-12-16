import axios from 'axios';
import React, { useEffect, useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom';

function EditDoctor() {
    const[name,setname]=useState("");
    const[email,setemail]=useState("");
    const[password,setpassword]=useState("");
    const[spec,setspec]=useState("");
    const[age,setage]=useState("");
    const[salary,setsalary]=useState("");
    const[gender,setgender]=useState("");

    const params=useParams();
    const navigate=useNavigate();

   async function getData(){
        try{
            let res=await axios.get(`http://localhost:3000/doctors/${params.id}`);
            console.log(res.data);
            setname(res.data.name);
            setage(res.data.age);
            setemail(res.data.email);
            setgender(res.data.gender);
            setpassword(res.data.password);
            setspec(res.data.spec);
            setsalary(res.data.salary);

        }
        catch(err){
            alert("something went wrong....")
        }
    }

    async function edit(event){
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
            let res=await axios.put(`http://localhost:3000/doctors/${params.id}`,doctor)
            console.log(res);
            alert("updated");
            // navigate to home
            navigate(-1);
        }
        catch(err){
            alert("something went wrong");
        }
    }


    useEffect(()=>{
        getData();
    },[])
  return (
    <div>
        <h1>Edit Doctor form</h1>
        
        <form onSubmit={edit}>
            <input type="text" placeholder='name' onChange={(e)=>setname(e.target.value)} value={name}/> <br />
            <input type="email" placeholder='email' onChange={(e)=>setemail(e.target.value)} value={email}/> <br />
            <input type="password" placeholder='password' onChange={(e)=>setpassword(e.target.value)} value={password}/> <br />
            <input type="text" placeholder='spec' onChange={(e)=>setspec(e.target.value)} value={spec}/> <br />
            <input type="number" placeholder='age'  onChange={(e)=>setage(e.target.value)} value={age}/> <br />
            <input type="number" placeholder='salary' onChange={(e)=>setsalary(e.target.value)} value={salary}/> <br />
            <select onChange={(e)=>setgender(e.target.value)} value={gender}>
                <option value="">Select</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
            </select> <br />
            <input type="submit" />
        </form>
    </div>
  )
}

export default EditDoctor
