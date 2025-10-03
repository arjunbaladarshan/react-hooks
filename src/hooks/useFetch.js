import { useDebugValue, useEffect, useState } from "react";

function useFetch(apiUrl,initialState=[],dependencies=[],fetchOptions={}){
  const [data,setData] = useState(initialState);
  const [isLoaded,setIsLoaded] = useState(false);
  const [error,setError] = useState("");

  useDebugValue(error);

  useEffect(()=>{
    setIsLoaded(false);
    fetch(apiUrl,fetchOptions)
    .then(res=>res.json())
    .then(res=>{
      setData(res);
      setIsLoaded(true);
    })
    .catch(error=>setError(error))
  },dependencies);
  return [data,isLoaded,error];
}

export default useFetch;