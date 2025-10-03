import React, { useCallback, useState } from 'react'

function CallbackHook() {
  const [counter, setCounter] = useState(0);
  const handleClick = useCallback(()=>{
    console.log("Function Created ",counter);
    setCounter(c => c+1);
  },[])
  return (
    <>
      <h1>{counter}</h1>
      <button onClick={handleClick}>Click</button>
    </>
  )
}

export default CallbackHook