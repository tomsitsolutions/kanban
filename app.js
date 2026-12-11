//variables
const form = document.querySelector('.add-item-form');
const input = document.querySelector('.add-item-input');
const todoList = document.querySelector('#todo-list');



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

    const newTask = document.createElement('div');
    newTask.className = 'tasks';
    newTask.textContent = text;

    todoList.appendChild(newTask);
    input.value = '';
    input.focus();
});