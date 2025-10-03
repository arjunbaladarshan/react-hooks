import React, { useDeferredValue, useEffect, useState } from 'react'

function DeferredValueHook() {
  const [value, setValue] = useState("");
  const [data,setData] = useState([]);
  const deferredValue = useDeferredValue(value);
  
  useEffect(()=>{
    let temp = [];
      for(let i=0;i<10000;i++){
        temp.push(value+" # "+i)
      }
      setData(temp);
  },[deferredValue])

  const handleChange = (e)=>{
    setValue(e.target.value);
  }

  return (
    <>
      <input type='text' onChange={handleChange}/>
      <ul>
        {
          data.map(d=><li>{d}</li>)
        }
      </ul>
    </>
  )
}

export default DeferredValueHook