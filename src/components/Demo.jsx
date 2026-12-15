import React, { useEffect, useState } from 'react'
import Card from './Card';

function Demo() {

  const[products,setProducts]=useState([]);

  async function getData(){
    try{
      let res=await fetch("http://localhost:3000/doctors");
      let data=await res.json();
      console.log(data);
      setProducts(data);
    }
    catch(err){
      alert("something went wrong");
    }
  }

  let newArr=products.map((item,ind)=>{
    return(
        <Card data={item} key={item.id}/>
    ) 
  });
  
  useEffect(()=>{
    getData();
  },[])
  return (
    <div>
          {/* <button onClick={getData}>getData</button> */}
          <div className='container'>
            {newArr}
          </div>
    </div>
  )
}

export default Demo

