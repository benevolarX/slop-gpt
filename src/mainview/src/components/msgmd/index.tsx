import { marked } from 'marked';
import { createMemo } from 'solid-js';

interface IProps {
  msg: string
}

export default function MessageMD(props: IProps) {
  const message = createMemo(() => marked.parse(props.msg));
  return <p innerHTML={message() as string}> loading </p>;
}
