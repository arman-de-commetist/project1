import { useState } from "react";

function InputExample() {
  const [value, setValue] = useState("");

  return (
    <div>
      <input 
        type="text" 
        value={value} 
        onChange={(e) => setValue(e.target.value)} 
        placeholder="Введите текст"
      />
      <p>Вы ввели: {value}</p>
    </div>
  );
}

export default InputExample;
