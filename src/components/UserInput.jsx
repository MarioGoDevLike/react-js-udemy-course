export default function UserInput({title, value, onChange}){
    return <p>
        <label htmlFor="current-savings">{title}</label>
        <input type="number" value={value} onChange={onChange}  />
        </p>
}
