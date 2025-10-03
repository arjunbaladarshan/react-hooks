import React, { useRef } from 'react'

function RefHook() {
  const myRef = useRef();
  return (
    <>
      <input type='text' ref={myRef} />
      <button onClick={()=>{
        myRef.current.value = "arjun bala"
      }}>Click</button>
    </>
  )
}

export default RefHook