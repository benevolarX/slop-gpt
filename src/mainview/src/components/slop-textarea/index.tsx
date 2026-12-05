interface IProps {
  value: string;
  onChange: (value: string) => void;
};

export function SlopTextarea(props: IProps) {
  return (<fieldset>
    <legend>prompt</legend>
    <textarea
      value={props.value}
      onInput={(e) => props.onChange(e.currentTarget.value)}
      id="my-prompt"
      class="prompt-textarea"
      placeholder="tapez votre question ici"
    ></textarea>
  </fieldset>)
}
