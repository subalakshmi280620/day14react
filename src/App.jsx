import React from "react";
import ControlledInput, {CheckboxExample, FormExample, FormSubmitExample, RadioExample, SelectDropdown, TextareaExample} from "./components/task";

function App(){
  return(
    <div>
      <ControlledInput />
      <FormExample />
      <TextareaExample />
      <SelectDropdown />
      <CheckboxExample />
      <RadioExample />
      <FormSubmitExample />
    </div>
  )
}

export default App;