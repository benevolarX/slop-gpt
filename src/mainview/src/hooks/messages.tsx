import { createStore } from "solid-js";

type Messages = {
  id: number;
  msg: string;
};

const [messages, setMessages] = createStore<Messages[]>([]);

const addMsg = (msg: string) =>
  setMessages((draft) => {
    return [...draft, { id: 0, msg }];
  });

export { messages, addMsg };
