const dialog = document.querySelector("#flyer-dialog");
const flyerImage = document.querySelector("#full-flyer");
const flyerTitle = document.querySelector("#flyer-title");

document.querySelectorAll("[data-flyer]").forEach((button) => {
  button.addEventListener("click", () => {
    flyerImage.src = button.dataset.flyer;
    flyerImage.alt = button.querySelector("img").alt;
    flyerTitle.textContent = button.dataset.title;
    dialog.showModal();
  });
});

document
  .querySelector("#close-dialog")
  .addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  const bounds = dialog.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  ) {
    dialog.close();
  }
});
document.querySelector("#year").textContent = new Date().getFullYear();
