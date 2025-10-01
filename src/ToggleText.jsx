import { useState } from "react";

function ToggleText() {
  const [text, setText] = useState("Привет");

  return (
    <div>
      <p>{text}</p>
      <button onClick={() => setText(text === "Привет" ? "Пока" : "Привет")}>
        Переключить
      </button>
    </div>
  );
}

export default ToggleText;
