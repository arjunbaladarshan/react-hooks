import React, { useState, useTransition } from 'react'

function TransitionHook() {
  const [value, setValue] = useState("");
  const [data,setData] = useState([]);
  const [isPending,startTransition] = useTransition();

  const handleChange = (e)=>{
    setValue(e.target.value);
    startTransition(()=>{
      let temp = [];
      for(let i=0;i<50000;i++){
        temp.push(e.target.value+" # "+i)
      }
      setData(temp);
    });
    
  }

  return (
    <>
      <input type='text' onChange={handleChange}/>
      <ul>
        {
          isPending && "please wait, result is pending....."
        }
        {
          data.map(d=><li>{d}</li>)
        }
      </ul>
    </>
  )
}

export default TransitionHook