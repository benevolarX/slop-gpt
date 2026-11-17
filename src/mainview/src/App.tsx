import SlopMenuAside from "./components/slop-menu-aside/index";
import SlopFooter from "./components/slop-footer/index";
//import "./app.css";

export default function App() {
  return (
    <div>
      <header>
        <h1> SLOP-GPT </h1>
      </header>

      <div>
        <SlopMenuAside />
        <main></main>
      </div>

      <SlopFooter />
    </div>
  );
}
