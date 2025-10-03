import React, { useImperativeHandle, useRef } from 'react'

function MyInput({parentRef}){
  const childRef = useRef();
  useImperativeHandle(parentRef,()=>{
    return({
      focusMe(){
        childRef.current.value= "arjun bala"
      }
    });
  })
  return(
    <>
      <input type='text' ref={childRef} />
    </>
  );
}

function ImperativeHook() {
  const parentRef = useRef();
  return (
    <>
      <MyInput parentRef={parentRef}/>
      <button onClick={()=>{
        parentRef.current.focusMe();
      }}>Click</button>
    </>
  )
}

export default ImperativeHook