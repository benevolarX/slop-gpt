const start = () => {
  console.log("Hello Electrobun view loaded!");
  let titre = document.getElementsByClassName("h1")
  if (titre.length > 0) {
    (titre[0] as HTMLTitleElement).innerText = "allo ?"
  }
}
document.addEventListener("readystatechange", () => {
  const elem = "addEventListener" in globalThis ? window : document;
  elem.addEventListener("load", start, false);
});