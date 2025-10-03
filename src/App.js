import { useEffect, useState } from "react";
import StudentAddActionState from "./hooks/ActionStateDemo";
import ContextDemo from "./hooks/ContextDemo";
import FormStatusDemo from "./hooks/FormStatusDemo";
import CustomHook from "./hooks/CustomHook";
import OptimisticHook from "./hooks/OptimisticHook";
import CallbackHook from "./hooks/CallbackHook";
import MemoHook from "./hooks/MemoHook";
import RefHook from "./hooks/RefHook";
import TransitionHook from "./hooks/TransitionHook";
import DeferredValueHook from "./hooks/DeferredValueHook";
import ImperativeHook from "./hooks/ImperativeHook";
import ReducerHook from "./hooks/ReducerHook";
import TodosApp from './hooks/TodoAdd'

function App() {
  
  return (
    <>
      {/* <ContextDemo/> */}
      {/* <StudentAddActionState/> */}
      {/* <FormStatusDemo/> */}
      {/* <CustomHook/> */}
      {/* <CallbackHook/> */}
      {/* <MemoHook/> */}
      {/* <RefHook/> */}
      {/* <TransitionHook/> */}
      {/* <DeferredValueHook/> */}
      {/* <ImperativeHook/> */}
      {/* <OptimisticHook/> */}
      {/* <ReducerHook/> */}
      <TodosApp/>
    </>
  );
}

export default App;
