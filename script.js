// Wait for the HTML to load
document.addEventListener("DOMContentLoaded", () => {
    
    // Select DOM elements
    const addButton = document.getElementById("add-task-btn");
    const taskInput = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");

    // Function to add a task
    function addTask() {
        const taskText = taskInput.value.trim(); // get and clean input

        if (taskText === "") {
            alert("Please enter a task.");
            return;
        }

        // Create li element
        const li = document.createElement("li");
        li.textContent = taskText;

        // Create remove button
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.className = "remove-btn";

        // Remove task on click
        removeBtn.onclick = () => {
            taskList.removeChild(li);
        };

        // Append remove button into li
        li.appendChild(removeBtn);

        // Add li to list
        taskList.appendChild(li);

        // Clear input field
        taskInput.value = "";
    }

    // Add button click event
    addButton.addEventListener("click", addTask);

    // Add task by pressing Enter
    taskInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            addTask();
        }
    });

    // Call addTask on DOM load (as per instructions)
    addTask();
});
