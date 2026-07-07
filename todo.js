/* ===================================================
   My To-Do List App — Logic (JavaScript)
   This file makes the app actually WORK.
   =================================================== */

// 1. Grab the parts of the page we need, using their id names.
const taskInput = document.getElementById('taskInput'); // the text box
const addBtn     = document.getElementById('addBtn');    // the Add button
const taskList   = document.getElementById('taskList');  // the <ul> list
const counter    = document.getElementById('counter');   // the "X tasks left" text

// 2. This function ADDS a new task to the list.
function addTask() {
  // Read what the user typed, and trim off empty spaces.
  const text = taskInput.value.trim();

  // If the box is empty, do nothing (don't add a blank task).
  if (text === '') {
    return;
  }

  // Create a new <li> (list item) in memory.
  const li = document.createElement('li');

  // Put the task text and a delete button inside it.
  li.innerHTML = `
    <span class="task-text">${text}</span>
    <button class="delete-btn">&times;</button>
  `;

  // When you CLICK the task text, toggle it done/undone.
  li.querySelector('.task-text').addEventListener('click', () => {
    li.classList.toggle('done');
    updateCounter();
  });

  // When you click the ✕ button, remove the task.
  li.querySelector('.delete-btn').addEventListener('click', () => {
    li.remove();
    updateCounter();
  });

  // Add the finished task to the visible list on the page.
  taskList.appendChild(li);

  // Clear the input box and put the cursor back in it, ready for the next task.
  taskInput.value = '';
  taskInput.focus();

  updateCounter();
}

// 3. This function counts how many tasks are NOT done yet.
function updateCounter() {
  const total = taskList.querySelectorAll('li').length;
  const done  = taskList.querySelectorAll('li.done').length;
  const left  = total - done;
  // Say "1 task left" (singular) or "3 tasks left" (plural).
  counter.textContent = left + (left === 1 ? ' task left' : ' tasks left');
}

// 4. Make things happen when the user interacts:
//    - Clicking the Add button runs addTask().
addBtn.addEventListener('click', addTask);

//    - Pressing "Enter" in the text box also adds the task.
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});
