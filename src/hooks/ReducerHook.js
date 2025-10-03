import React, { useReducer } from 'react'

function myReducer(state,action){
  if(action.type=='inc'){
    return(
      {
        count: state.count+1
      }
    );
  }
  else  if(action.type=='dec'){
    return(
      {
        count: state.count-1
      }
    );
  }
  else{
    return state;
  }
}

function ReducerHook() {
  const [state,dispatch] = useReducer(myReducer,{count:123})
  return (
    <div>
      <h1>{state.count}</h1>
      <button onClick={()=>{ dispatch({type:'inc'}) }}>Increment</button>
      <button onClick={()=>{ dispatch({type:'dec'}) }}>Decrement</button>
      <button onClick={()=>{ dispatch({type:'asdfasdf'}) }}>asdfasdf</button>
    </div>
  )
}

export default ReducerHook