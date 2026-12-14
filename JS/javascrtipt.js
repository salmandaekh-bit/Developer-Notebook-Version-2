
function welcomeFunction() {
  let project =document.getElementById("welcome");
  const name = prompt("Welcome to my Developer Engineering Notebook! What's your name?");
  alert(`Hello! ${name}! Ready to learn about my work?`);
}

welcomeFunction()

function myFunction() {
  var element = document.body;
  element.classList.toggle("dark-mode");
}

myFunction()


document.addEventListener("DOMContentLoaded", () => {
  const backToTopButton = document.getElementById("backToTop");

  if (backToTopButton) {
    backToTopButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});