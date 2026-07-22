const buttons = document.querySelectorAll(".buttons button");
const display = document.querySelector(".display");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    if (display.textContent === "0") {
      display.textContent = "";
    }
    if (
      button.classList.contains("number") ||
      button.classList.contains("operator") ||
      button.classList.contains("decimal")
    ) {
      display.textContent += button.textContent;
    }
    if (button.classList.contains("delete")) {
      display.textContent = display.textContent.slice(0, -1);
      if (display.textContent === "") {
        display.textContent = "0";
      }
    }
    if (button.classList.contains("clear")) {
      display.textContent = "0";
    }
    if (button.classList.contains("equal")) {
      try {
        let expression = display.textContent;
        expression = expression.replaceAll("×", "*");
        expression = expression.replaceAll("÷", "/");
        display.textContent = eval(expression);
      } catch {
        display.textContent = "Error";
      }
    }
  });
});
