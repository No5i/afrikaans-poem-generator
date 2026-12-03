function generatePoem(event) {
  event.preventDefault();

  new Typewriter("#poem", {
    strings: "Die son sak stadig oor die see,",
    autoStart: true,
    delay: 1,
    cursor: "",
  });
}

let poemFormElement = document.querySelector("#poem-generator-form");
poemFormElement.addEventListener("submit", generatePoem);
