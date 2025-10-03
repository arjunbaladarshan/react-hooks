import React from 'react'
import useFetch from './useFetch'

function CustomHook() {
  const [dataStu,isLoadedStu,errorStu] = useFetch("https://62d6c51451e6e8f06f12bd5d.mockapi.io/students",[],[],{method:"GET"})
  const [dataFac,isLoadedFac,errorFac] = useFetch("https://openlibrary.org/search.json?q=java",{})
  
  console.log(dataFac)
  return (
    <>
      <span style={{color:"red"}}>{errorStu.message}</span>
      {!isLoadedStu && <h1>Loading Students.....</h1>}
      <ul>
        {
          dataStu?.map((stu)=>(
            <li>{stu.StudentName}</li>
          ))
        }
      </ul>

      <span style={{color:"red"}}>{errorFac.message}</span>
      {!isLoadedFac && <h1>Loading Faculty.....</h1>}
      <ol>
        {
          dataFac.docs?.map((stu)=>(
            <li>{stu.title}</li>
          ))
        }
      </ol>
    </>
  )
}

export default CustomHook