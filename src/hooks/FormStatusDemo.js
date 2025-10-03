import React from 'react'
import { useFormStatus } from 'react-dom';

function SubmitButton(){
  const {pending} = useFormStatus();
  console.log(pending);
  return(
    <button disabled={pending}>Add Student</button>
  );
}

function AddStudent(){
  return(
    <form action={async ()=>{
      await fetch("https://62d6c51451e6e8f06f12bd5d.mockapi.io/faculties",{
        method:"POST",
        body:JSON.stringify({facultyName:"arjun",facultyCode:"AVB",facultyImage:"asdf"}),
        headers:{
          'Content-Type':"application/json"
        }
      })
    }}>
      <input type='text' />
      <input type='text' />
      <input type='text' />
      <SubmitButton/>

    </form>
  );
}

function FormStatusDemo() {
  return (
    <>
      <AddStudent/>
    </>
  )
}

export default FormStatusDemo