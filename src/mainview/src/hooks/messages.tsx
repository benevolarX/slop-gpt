import { createStore } from "solid-js";

export type Messages = {
  id: number;
  who: string;
  msg: string;
};

const [messages, setMessages] = createStore<Messages[]>([]);

const addMsg = (msg: string, who: string = "me") =>
  setMessages((draft) => {
    return [...draft, { id: 0, msg, who }];
  });

export { messages, addMsg };
