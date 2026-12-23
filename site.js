const tour = document.querySelector("dialog");
const choices = tour.querySelectorAll(".choices button");
const previews = tour.querySelectorAll("img");
const descriptions = tour.querySelectorAll("p");

document.querySelector("#explore").addEventListener("click", () => tour.showModal());
choices.forEach((choice, index) => {
  choice.addEventListener("click", () => {
    choices.forEach((button, i) => {
      button.setAttribute("aria-pressed", i === index);
      previews[i].hidden = descriptions[i].hidden = i !== index;
    });
  });
});
