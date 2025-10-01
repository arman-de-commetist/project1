import ToggleText from "./ToggleText";
import InputExample from "./InputExample";
import ThemeSwitcher from "./ThemeSwitcher";

function App() {
  return (
    <div className="App">
      <h1>Примеры useState</h1>

      <section>
        <h2>1. Привет ↔ Пока</h2>
        <ToggleText />
      </section>

      <section>
        <h2>2. Инпут</h2>
        <InputExample />
      </section>

      <section>
        <h2>3. Переключатель темы</h2>
        <ThemeSwitcher />
      </section>
    </div>
  );
}

export default App;
