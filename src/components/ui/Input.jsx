import './input.scss'

const Input = ({ type, name, value, placeholder, onChange, labelFor, label }) => 
{
  return (
    <>
      <label htmlFor={labelFor}>{label}</label>
      <input 
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="input"
      />
    </>
  )
}

export default Input
