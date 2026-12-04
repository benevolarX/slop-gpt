import { marked } from 'marked';
import { createMemo } from 'solid-js';
// import DOMPurify from 'dompurify';
import { type Messages } from "../../store/messages"
import "./style.css"

interface IProps {
  msg: Messages
}

export default function MessageMD(props: IProps) {
  const message = createMemo(() => marked.parse(props.msg.msg));
  // DOMPurify.sanitize(dirty, { USE_PROFILES: { html: true } })
  return <p class={`msg_${props.msg.who}`} innerHTML={message() as string}> loading </p>;
}
