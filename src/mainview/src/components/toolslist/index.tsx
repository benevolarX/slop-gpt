import { For, type Setter } from "solid-js";
import { ToolBtn } from "../toolbtn";
//import { getToolsList } from "../../rpc";
import "./style.css"

interface IProps {
  value: { [k: string]: ToolState };
  setChecked: Setter<{ [key: string]: ToolState }>;
};

export interface ToolState {
  desc: string,
  enable: boolean
}

export function ToolsList(props: IProps) {

  const handleChange = (e: Event) => {
    e.preventDefault()
    props.setChecked(old => {
      let name = (e.target as HTMLInputElement).name
      let enable = (e.target as HTMLInputElement).checked
      return { ...old, [name]: { ...old[name], enable } }
    })
  }

  return <fieldset class="listtool" onChange={handleChange}>
    <legend>tools</legend>
    <For each={Object.entries(props.value)}>
      {([name, state]) => (
        <ToolBtn name={name} description={state.desc} enabled={state.enable} />
      )}
    </For>
  </fieldset>
}
