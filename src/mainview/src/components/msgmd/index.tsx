import { marked } from 'marked';
import { createMemo } from 'solid-js';
// import DOMPurify from 'dompurify';

interface IProps {
  msg: string
}

export default function MessageMD(props: IProps) {
  const message = createMemo(() => marked.parse(props.msg));
  // DOMPurify.sanitize(dirty, { USE_PROFILES: { html: true } })
  return <p innerHTML={message() as string}> loading </p>;
}
