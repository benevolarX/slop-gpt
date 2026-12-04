import { useToggle } from "../../hooks/toggle";
import "./style.css"

interface IProps {
  name: string,
  description: string,
  enabled: boolean
}

export function ToolBtn(props: IProps) {
  const { open, toggle } = useToggle(props.enabled)
  return <label data-tooltip={props.description} class={{ active: open(), toolbtn: true }} onClick={toggle} >
    <input type="checkbox" checked={open()} name={props.name} id="tools" />
    { props.name }
  </label>
}
