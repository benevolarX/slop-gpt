//import { useToggle } from "../../hooks/toggle";
import "./style.css"

interface IProps {
  name: string,
  description: string,
  enabled: boolean
}

export function ToolBtn(props: IProps) {
  //const { open, toggle } = useToggle(props.enabled)
  return (<div class="toolbtn">
    <input type="checkbox" checked={props.enabled} name={props.name} id={props.name} />
    <label for={props.name} data-tooltip={props.description} /*onClick={toggle}*/ >
      { props.name }
    </label>
  </div>)
}
