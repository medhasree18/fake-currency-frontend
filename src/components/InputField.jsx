function InputField({ type, name, placeholder, onChange }) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      onChange={onChange}
      style={{ display: "block", margin: "5px", padding: "8px" }}
    />
  );
}

export default InputField;