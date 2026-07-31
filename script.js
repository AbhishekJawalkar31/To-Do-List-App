const inputText = document.querySelector(".input");
const button = document.querySelector(".add-button");
const tasks = document.querySelector(".added-tasks");

let editingSpan = null;

button.addEventListener("click", (e) => {
    e.preventDefault();

    if(editingSpan !== null) {
        editingSpan.textContent = inputText.value;
        editingSpan = null;
        inputText.value = "";
        button.textContent = "Add";
        return;
    }



    if(inputText.value !== "") {
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const span = document.createElement("span");
        span.textContent = inputText.value;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.classList.add("edit-btn");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "x";
        deleteButton.style.backgroundColor = "white";

        const br = document.createElement("br");

        const taskItem = document.createElement("div");
        taskItem.classList.add("task-item");

        taskItem.appendChild(checkbox);
        taskItem.appendChild(span);
        taskItem.appendChild(editButton);
        taskItem.appendChild(deleteButton);
        taskItem.appendChild(br);

        tasks.appendChild(taskItem);

        inputText.value = "";



        checkbox.addEventListener("change", (e) => {
            if(checkbox.checked) {                         // (e.target.checked) can also be used
                span.style.textDecoration = "line-through";
            }
            else {
                span.style.textDecoration = "none";
            }
        });



        editButton.addEventListener("click", (e) => {
            e.preventDefault();

            button.textContent = "Save";
            editingSpan = span;
            inputText.value = span.textContent;
        });



        deleteButton.addEventListener("click", (e) => {
            e.preventDefault();
            taskItem.remove();
        })        
    }
});