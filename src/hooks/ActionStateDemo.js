import { useActionState } from "react";

export default function StudentAddActionState(){
  function handleSubmit(prevData, formData){
    console.log(formData.get("FirstName"))
    return prevData+1;
  }
  const [state, formAction] = useActionState(handleSubmit,0);
  return(
    <>
      <h1>{state}</h1>
      <form>
        <input type="text" name="FirstName" />
        <input type="text" name="LastName" />
        <button formAction={formAction}>Add</button>
      </form>
    </>
  );
}