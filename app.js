//variables
const form = document.querySelector('.add-item-form');
const input = document.querySelector('.add-item-input');
const todoList = document.querySelector('#todo-list');
const pendingList = document.querySelector('#pending-list');
const completedList = document.querySelector('#completed-list');



//logic for capturing input
form.addEventListener('submit', (event) => {
    event.preventDefault();
    //get the value of input and trim spaces trailing and leading
    //input field variable is already defined above
    const text = input.value.trim();
  
    //if the input is empty, do not add to the list
    if (!text) {
        return;
    }
    //create a new div element for the task
    const newTask = document.createElement('div');
    newTask.className = 'tasks';
    const taskText = document.createElement('span');
    taskText.textContent = text;
    newTask.appendChild(taskText);
    //create a button for moving the task to the right
    const leftBtn = document.createElement('button');
    leftBtn.type = 'button';
    leftBtn.textContent = '<-';
    //create a button for moving the task to the left
    const rightBtn = document.createElement('button');
    rightBtn.type = 'button';
    rightBtn.textContent = '->';

    //append the buttons to the new task div
    newTask.append(leftBtn, taskText, rightBtn);

    // Move Right
    rightBtn.addEventListener('click', () => {
        if (newTask.parentElement === todoList) {
            pendingList.appendChild(newTask);
        } else if (newTask.parentElement === pendingList) {
            completedList.appendChild(newTask);
        }
    });

    // Move Left
    leftBtn.addEventListener('click', () => {
        if (newTask.parentElement === completedList) {
            pendingList.appendChild(newTask);
        } else if (newTask.parentElement === pendingList) {
            todoList.appendChild(newTask);
        }
    });

    //append the new task to the todo list
    todoList.appendChild(newTask);
    input.value = '';
    input.focus();
});

//logic for moving tasks between columns