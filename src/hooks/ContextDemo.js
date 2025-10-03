import { createContext, useContext } from "react";
const NameContext = createContext();
function C(){
  const name = useContext(NameContext);
  return(
    <h1>{name}</h1>
  );
}

function B(){
  return(<C/>);
}

function ContextDemo(){
  
  let name = "arjun";
  return(
    <NameContext value={name}>
      <B/>
    </NameContext>
  );

}

export default ContextDemo;