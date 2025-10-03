import React, { useMemo, useState } from 'react'

function MemoHook() {
  const [count,setCount] = useState(0);
  const [endValue,setEndValue] = useState(1000000000);

  const ans = useMemo(()=>{
    let sum = 0;
    for(let i=0;i<endValue;i++){
      sum+=i;
    }
    return sum;
  },[endValue]);


  return (
    <>
      Current state = {count}<br/>
      ANs = {ans}
      <br/>
      <input onChange={(e)=>setEndValue(parseInt(e.target.value))} value={endValue} />
      <button onClick={()=>{setCount(c=>c+1)}}>Click</button>
    </>
  )
}

export default MemoHook