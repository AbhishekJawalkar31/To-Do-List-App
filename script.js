const inputText = document.querySelector(".input");
const button = document.querySelector(".add-button");
const tasks = document.querySelector(".added-tasks");

button.addEventListener("click", (e) => {
    e.preventDefault();

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const span = document.createElement("span");
    span.textContent = inputText.value;

    tasks.appendChild(checkbox);
    tasks.appendChild(span);
    tasks.appendChild(document.createElement("br"));

    checkbox.addEventListener("change", (e) => {
        if(checkbox.checked) {                         // (e.target.checked) can also be used
            span.style.textDecoration = "line-through";
        }
        else {
            span.style.textDecoration = "none";
        }
    });

    inputText.value = "";
});