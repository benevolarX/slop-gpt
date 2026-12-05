import { createSignal, For } from "solid-js";
import { ToolBtn } from "../toolbtn";
import { getToolsList } from "../../rpc";
import "./style.css"

interface IProps {
  value: { [k: string]: ToolState };
  onChange: (value: { [k: string]: ToolState }) => void;
};

export interface ToolState {
  desc: string,
  enable: boolean
}

export function ToolsList(props: IProps) {

  const [tools] = createSignal(() => {
    return getToolsList().then(r => {
      let rep: Record<string, ToolState> = {}
      for (let [n, desc] of Object.entries(r)) {
        rep = { ...rep, [n]: { desc, enable: false }}
      }
      return rep
    })
  })

  return <fieldset class="listtool">
    <legend>tools</legend>
    <For each={Object.entries(tools())}>
      {([name, state]) => (
        <ToolBtn name={name} description={state.desc} enabled={state.enable} />
      )}
    </For>
  </fieldset>
}
