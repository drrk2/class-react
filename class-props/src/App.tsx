import Card from "./components/Card";
import { APITester } from "./APITester";
import "./index.css";

import logo from "./logo.svg";
import reactLogo from "./react.svg";

export function App() {
  const items = ['React', 'Javascript', 'Vite'];
  return (
    <section>
      <h1>Hola Mundo</h1>
      <Card title = "Titulo" description = "Este es un titulo" text = "Este es un texto"/>
      <Card title = "Card 1" description = "Esta es una descripcion" text = "Este es un texto"/>
    <ul>
      {
        items.map((item, index) =>(
          <li key={index}>{item}</li>
        ))
      }
    </ul>

    </section>
  );
}

export default App;
