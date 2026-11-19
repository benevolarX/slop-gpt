import { createSignal, createMemo } from "solid-js"
import SlopMenuAside from "./components/slop-menu-aside/index";
import SlopFooter from "./components/slop-footer/index";
import "./app.css";

export default function App() {
  const [open, setOpen] = createSignal(true)
  const toggle = createMemo(() => {

  })
  return (
    <div class="container page">
      <header class="section haut">
        <button onClick={() => setOpen(!open())}> S </button>
        <h1 class="title"> SLOP-GPT </h1>
      </header>

      <div class={`section principal ${open() ? "aside-open" : "aside-close"}`}>
        <SlopMenuAside />
        <main>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
          </p>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consectetur, repellat ipsum. Debitis deserunt et ipsum consectetur aperiam. Explicabo, assumenda iure, nostrum soluta dolore impedit officia vero sequi aperiam, modi ex.
          </p>
        </main>
      </div>

      <SlopFooter />
    </div>
  );
}
