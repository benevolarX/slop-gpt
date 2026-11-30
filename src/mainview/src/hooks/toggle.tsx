import { createSignal } from "solid-js";

export function useToggle(val: boolean) {
  const [open, setOpen] = createSignal(val);
  const toggle = () => setOpen((v) => !v);
  return { open, toggle };
}
