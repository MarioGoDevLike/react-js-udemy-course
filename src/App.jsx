import { useState } from "react";
import TextInput from "./components/TextInput";
import Results from "./components/Results";

function App() {
   const [hasChanged, setHasChanged] = useState(false);
   const [inputValue, setInputValue] = useState({
    initialInvestment: '',
    annualInvestment: '',
    expectedReturn: '',
    duration: 10,
  });
  


  function handleChange(field, value) {
    setInputValue((prev) => ({
      ...prev,
      [field]: value,  
    }));
    setHasChanged(true);
  }

  return (
    <>
      <TextInput inputValue={inputValue} handleChange={handleChange} />
      <Results inputValue={inputValue} hasChanged={hasChanged}/>
    </>
  );
}

export default App;
