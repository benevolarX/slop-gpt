//import { createSignal } from "solid-js";
import { openModel } from "../../rpc"

interface IProps {
  model: () => string|null, 
  setModel: (s: string) => void,
}

export function SlopModel(props: IProps) {

  const handle = async (e: Event) => {
    e.preventDefault()
    await openModel().then(r => {
      props.setModel(r.fileName)
    })
  }

  return (<fieldset>
    <legend>modele</legend>
    <button onClick={handle}> Choisir un fichier gguf </button>
    <span>{props.model()}</span>
  </fieldset>)
}