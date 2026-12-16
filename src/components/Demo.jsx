import React, { useEffect, useState } from 'react'
import Card from './Card';

function Demo() {

  const[products,setProducts]=useState([]);
  const[loading,setLoading]=useState(false);

  async function getData(){
    try{
      setLoading(true);
      let res=await fetch("http://localhost:3000/doctors");
      let data=await res.json();
      console.log(data);
      setProducts(data);
    }
    catch(err){
      alert("something went wrong");
    }
    finally{
      setLoading(false);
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
            {loading==true?<h1>Loading</h1>:newArr}
          </div>
    </div>
  )
}

export default Demo

