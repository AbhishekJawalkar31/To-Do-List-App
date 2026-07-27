const inputText = document.querySelector(".input");
const button = document.querySelector(".add-button");
const tasks = document.querySelector(".added-tasks");

button.addEventListener("click", (e) => {
    e.preventDefault();
    
    tasks.innerHTML += `<li><p>${inputText.value}</p></li>`;
    inputText.value = "";
    
})
