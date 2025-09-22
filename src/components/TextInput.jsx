import UserInput from "./UserInput";

export default function TextInput({inputValue, handleChange}){

    return <section id="user-input">
    <div className="input-group">
        <UserInput title="Initial Investment ($)" value={inputValue.initialInvestment} onChange={(e)=>handleChange("initialInvestment", e.target.value)}/>
        <UserInput title="Annual Investment ($)" value={inputValue.annualInvestment} onChange={(e)=>handleChange("annualInvestment", e.target.value)}/>
      </div>
      <div className="input-group">
       <UserInput title="Expected Return (%, per year)" value={inputValue.expectedReturn} onChange={(e)=>handleChange("expectedReturn", e.target.value)}/>
        <UserInput title="Investment Duration (years)" value={inputValue.duration} onChange={(e)=>handleChange("duration", e.target.value)}/>
      </div>
    </section>;
    }